import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore, type NearbyPrompt } from '../../store/usePortfolioStore';
import { DESTINATIONS, DESTINATION_BY_ID, GUIDED_TOUR_IDS, SPAWN_POINT } from '../../data/destinations';

// Shared touch input state driven by mobile virtual joystick
export const touchInput = {
  moveX: 0,
  moveY: 0,
  jump: false,
};

// Hero camera framing matching golden-hour stone arch → timber bridge → Engineering Guild → hilltop castle
const HERO_CAM_POS = new THREE.Vector3(-1.4, 3.6, 25.0);
const HERO_LOOK_AT = new THREE.Vector3(3.8, 3.4, 2.0);

function sampleGroundHeight(x: number, z: number): number {
  if (z >= 7.2 && z <= 22.8) {
    const t = (21.8 - z) / 14.4;
    if (t >= -0.05 && t <= 1.05) {
      const clampedT = THREE.MathUtils.clamp(t, 0, 1);
      const bridgeX = -0.4 + clampedT * 5.4 + Math.sin(clampedT * Math.PI) * 1.1;
      if (Math.abs(x - bridgeX) < 2.75) {
        return 0.52 + Math.sin(clampedT * Math.PI) * 1.42 + 0.14;
      }
    }
  }
  return 0.14;
}

const INTERACT_POINTS: Array<NearbyPrompt & { position: [number, number, number]; radius: number }> = [
  ...DESTINATIONS.map((d) => ({
    id: `dest-${d.id}`,
    label: `${d.worldInteraction} · E or click`,
    action: 'destination' as const,
    destinationId: d.id,
    position: d.worldAnchor,
    radius: d.id === 'about' ? 4.4 : 4.8,
  })),
  {
    id: 'guild-door',
    label: 'Toggle Guild Doors · E',
    action: 'guildDoor',
    position: [9.4, 1.5, 4.4],
    radius: 3.8,
  },
];

export function PlayerController() {
  const { camera, gl } = useThree();
  const mode = usePortfolioStore((s) => s.mode);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const headBob = usePortfolioStore((s) => s.headBob);
  const mouseSensitivity = usePortfolioStore((s) => s.mouseSensitivity);
  const mapOpen = usePortfolioStore((s) => s.mapOpen);
  const activePanel = usePortfolioStore((s) => s.activePanel);
  const tourActive = usePortfolioStore((s) => s.tourActive);
  const tourIndex = usePortfolioStore((s) => s.tourIndex);
  const teleportRequest = usePortfolioStore((s) => s.teleportRequest);
  const walkTarget = usePortfolioStore((s) => s.walkTarget);
  const setWalkTarget = usePortfolioStore((s) => s.setWalkTarget);
  const clearTeleport = usePortfolioStore((s) => s.clearTeleport);
  const savedPlayerPos = usePortfolioStore((s) => s.savedPlayerPos);
  const savedPlayerYaw = usePortfolioStore((s) => s.savedPlayerYaw);
  const savePlayerTransform = usePortfolioStore((s) => s.savePlayerTransform);
  const setNearbyPrompt = usePortfolioStore((s) => s.setNearbyPrompt);
  const setPointerLocked = usePortfolioStore((s) => s.setPointerLocked);
  const setMapOpen = usePortfolioStore((s) => s.setMapOpen);
  const openPanel = usePortfolioStore((s) => s.openPanel);
  const openDestination = usePortfolioStore((s) => s.openDestination);
  const toggleGuildDoor = usePortfolioStore((s) => s.toggleGuildDoor);

  const keys = useRef<Set<string>>(new Set());
  const yaw = useRef(-0.22);
  const pitch = useRef(-0.02);
  const velY = useRef(0);
  const onGround = useRef(true);
  const dragging = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });
  const playerPos = useRef(new THREE.Vector3(...SPAWN_POINT.position));
  const lookTarget = useRef(new THREE.Vector3());
  const lastPromptId = useRef<string | null>(null);
  const lastSaveTime = useRef(0);
  const bobPhase = useRef(0);

  // Clear held keys whenever a panel/map opens so movement stops cleanly
  useEffect(() => {
    if (activePanel || mapOpen) {
      keys.current.clear();
      dragging.current = false;
    }
  }, [activePanel, mapOpen]);

  // Restore saved location when returning to village exploration
  useEffect(() => {
    if (mode === 'explore' && savedPlayerPos) {
      playerPos.current.set(...savedPlayerPos);
      if (savedPlayerYaw !== null) yaw.current = savedPlayerYaw;
    }
  }, [mode, savedPlayerPos, savedPlayerYaw]);

  // Handle instant teleport requests from Map / Tour / Return to Spawn
  useEffect(() => {
    if (!teleportRequest) return;
    playerPos.current.set(...teleportRequest.position);
    const dir = new THREE.Vector3(...teleportRequest.lookAt).sub(playerPos.current).normalize();
    yaw.current = Math.atan2(-dir.x, -dir.z);
    pitch.current = THREE.MathUtils.clamp(Math.asin(dir.y), -0.68, 0.68);
    velY.current = 0;
    onGround.current = true;
    clearTeleport();
  }, [teleportRequest, clearTeleport]);

  // Keyboard & pointer controls (ignores shortcuts while typing in inputs!)
  useEffect(() => {
    const dom = gl.domElement;

    const isFormTarget = (target: EventTarget | null) =>
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target instanceof HTMLSelectElement ||
      (target instanceof HTMLElement && target.isContentEditable);

    const onKeyDown = (e: KeyboardEvent) => {
      if (isFormTarget(e.target)) return;
      const code = e.code;

      if (code === 'Escape') {
        if (document.pointerLockElement) document.exitPointerLock();
        const st = usePortfolioStore.getState();
        if (st.activePanel) st.openPanel(null);
        else if (st.mapOpen) st.setMapOpen(false);
        else if (st.mobileSectionsOpen) st.setMobileSectionsOpen(false);
        return;
      }

      if (mode !== 'explore') return;

      // Number shortcuts 1–9 → unified destination registry!
      if (!e.ctrlKey && !e.metaKey && !e.altKey && /^Digit[1-9]$/.test(code)) {
        const keyDigit = code.replace('Digit', '');
        const dest = DESTINATIONS.find((d) => d.key === keyDigit);
        if (dest) {
          e.preventDefault();
          openDestination(dest.id);
        }
        return;
      }

      if (code === 'KeyM') {
        e.preventDefault();
        setMapOpen(!usePortfolioStore.getState().mapOpen);
        return;
      }

      if (code === 'KeyE') {
        const st = usePortfolioStore.getState();
        if (st.activePanel || st.mapOpen) return;
        const prompt = st.nearbyPrompt;
        if (prompt) {
          if (prompt.action === 'guildDoor') toggleGuildDoor();
          else if (prompt.destinationId) openDestination(prompt.destinationId);
        }
        return;
      }

      keys.current.add(code);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keys.current.delete(e.code);
    };

    const onMouseDown = (e: MouseEvent) => {
      const st = usePortfolioStore.getState();
      if (st.mode !== 'explore' || st.mapOpen || st.activePanel || st.tourActive) return;
      if (e.button === 0) {
        dragging.current = true;
        lastMouse.current = { x: e.clientX, y: e.clientY };
      }
    };

    const onMouseUp = () => {
      dragging.current = false;
    };

    const onMouseMove = (e: MouseEvent) => {
      const st = usePortfolioStore.getState();
      if (st.mode !== 'explore' || st.mapOpen || st.activePanel || st.tourActive) return;
      const sens = st.mouseSensitivity;

      if (document.pointerLockElement === dom) {
        yaw.current -= e.movementX * 0.0024 * sens;
        pitch.current = THREE.MathUtils.clamp(pitch.current - e.movementY * 0.0022 * sens, -0.82, 0.82);
      } else if (dragging.current) {
        const dx = e.clientX - lastMouse.current.x;
        const dy = e.clientY - lastMouse.current.y;
        lastMouse.current = { x: e.clientX, y: e.clientY };
        yaw.current -= dx * 0.004 * sens;
        pitch.current = THREE.MathUtils.clamp(pitch.current - dy * 0.0036 * sens, -0.82, 0.82);
      }
    };

    const onPointerLockChange = () => {
      setPointerLocked(document.pointerLockElement === dom);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('pointerlockchange', onPointerLockChange);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
    };
  }, [gl.domElement, mode, mouseSensitivity, setMapOpen, openPanel, openDestination, toggleGuildDoor, setPointerLocked]);

  useFrame((state, delta) => {
    if (typeof document !== 'undefined' && document.hidden) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // ── HERO MODE: Cinematic golden-hour postcard framing ──
    if (mode === 'hero') {
      const swayX = reducedMotion ? 0 : Math.sin(t * 0.28) * 0.35;
      const swayY = reducedMotion ? 0 : Math.cos(t * 0.22) * 0.14;
      camera.position.lerp(
        lookTarget.current.set(HERO_CAM_POS.x + swayX, HERO_CAM_POS.y + swayY, HERO_CAM_POS.z),
        0.08,
      );
      camera.lookAt(HERO_LOOK_AT);
      return;
    }

    // ── GUIDED TOUR MODE: Safe vantage point at current stop (instant on reduced motion) ──
    if (tourActive) {
      const destId = GUIDED_TOUR_IDS[tourIndex] ?? GUIDED_TOUR_IDS[0];
      const dest = DESTINATION_BY_ID[destId];
      const goal = new THREE.Vector3(...dest.arrivalPos).add(new THREE.Vector3(0, 1.35, 1.6));
      if (reducedMotion) camera.position.copy(goal);
      else camera.position.lerp(goal, 0.09);
      camera.lookAt(...dest.cameraTarget);
      return;
    }

    // Pause movement while reading any overlay panel or map
    const movementPaused = mapOpen || activePanel !== null;
    let isMoving = false;
    if (!movementPaused) {
      const forward = new THREE.Vector3(-Math.sin(yaw.current), 0, -Math.cos(yaw.current));
      const right = new THREE.Vector3(Math.cos(yaw.current), 0, -Math.sin(yaw.current));
      const move = new THREE.Vector3();

      if (keys.current.has('KeyW') || keys.current.has('ArrowUp')) move.add(forward);
      if (keys.current.has('KeyS') || keys.current.has('ArrowDown')) move.sub(forward);
      if (keys.current.has('KeyD') || keys.current.has('ArrowRight')) move.add(right);
      if (keys.current.has('KeyA') || keys.current.has('ArrowLeft')) move.sub(right);

      if (Math.abs(touchInput.moveX) > 0.08 || Math.abs(touchInput.moveY) > 0.08) {
        move.addScaledVector(right, touchInput.moveX);
        move.addScaledVector(forward, -touchInput.moveY);
      }

      const sprint = keys.current.has('ShiftLeft') || keys.current.has('ShiftRight');
      const speed = sprint ? 11.2 : 6.4;

      if (move.lengthSq() > 0.001) {
        // Cancel automated click-to-walk on any manual movement input
        if (walkTarget) setWalkTarget(null);
        move.normalize();
        playerPos.current.addScaledVector(move, speed * dt);
        isMoving = true;
      } else if (walkTarget) {
        const dx = walkTarget[0] - playerPos.current.x;
        const dz = walkTarget[2] - playerPos.current.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.75) {
          setWalkTarget(null);
        } else {
          playerPos.current.x += (dx / dist) * 6.2 * dt;
          playerPos.current.z += (dz / dist) * 6.2 * dt;
          isMoving = true;
        }
      }

      playerPos.current.x = THREE.MathUtils.clamp(playerPos.current.x, -26, 26);
      playerPos.current.z = THREE.MathUtils.clamp(playerPos.current.z, -21, 25);

      const groundY = sampleGroundHeight(playerPos.current.x, playerPos.current.z) + 1.72;

      if ((keys.current.has('Space') || touchInput.jump) && onGround.current) {
        velY.current = 7.4;
        onGround.current = false;
        touchInput.jump = false;
      }

      velY.current -= 19.5 * dt;
      playerPos.current.y += velY.current * dt;

      if (playerPos.current.y <= groundY) {
        playerPos.current.y = groundY;
        velY.current = 0;
        onGround.current = true;
      }

      // Safe fall recovery
      if (playerPos.current.y < -6) {
        playerPos.current.set(...SPAWN_POINT.position);
        velY.current = 0;
        onGround.current = true;
      }
    }

    let bobOffset = 0;
    if (headBob && isMoving && onGround.current && !reducedMotion) {
      bobPhase.current += dt * 9.5;
      bobOffset = Math.sin(bobPhase.current) * 0.055;
    }

    camera.position.set(playerPos.current.x, playerPos.current.y + bobOffset, playerPos.current.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = yaw.current;
    camera.rotation.x = pitch.current;

    if (t - lastSaveTime.current > 1.2) {
      lastSaveTime.current = t;
      savePlayerTransform([playerPos.current.x, playerPos.current.y, playerPos.current.z], yaw.current);
    }

    // Nearest interactable landmark check for crisp `[E]` HUD prompt
    let nearest: (typeof INTERACT_POINTS)[number] | null = null;
    let bestDist = Infinity;
    for (const item of INTERACT_POINTS) {
      const d = Math.hypot(playerPos.current.x - item.position[0], playerPos.current.z - item.position[2]);
      if (d < item.radius && d < bestDist) {
        bestDist = d;
        nearest = item;
      }
    }

    const nextId = nearest?.id ?? null;
    if (nextId !== lastPromptId.current) {
      lastPromptId.current = nextId;
      setNearbyPrompt(
        nearest
          ? {
              id: nearest.id,
              label: nearest.label,
              action: nearest.action,
              destinationId: nearest.destinationId,
            }
          : null,
      );
    }
  });

  return null;
}
