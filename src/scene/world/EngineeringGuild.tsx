import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getVoxelTextures } from '../textures/voxelAtlas';
import { createWaterfallMaterial } from '../shaders/waterShader';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { GlowingWindow, HangingVine, VoxelLantern, VoxelSignpost } from './SharedProps';

// Iconic Hero Engineering Guild on the right side of the bridge!
// Features uneven mossy stone foundation, cream plaster + dark timber framing,
// steep teal-copper shingled roofs, golden gear-and-compass banner, brick chimney smoke,
// rotating voxel waterwheel + cascading waterfall, working hinged double doors, and furnished interior with API Lab desk.
export function EngineeringGuild() {
  const tex = useMemo(() => getVoxelTextures(), []);
  const waterfallMat = useMemo(() => createWaterfallMaterial(), []);
  const wheelRef = useRef<THREE.Group>(null);
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const smokeRefs = useRef<Array<THREE.Mesh | null>>([]);
  const splashRefs = useRef<Array<THREE.Mesh | null>>([]);

  const guildDoorOpen = usePortfolioStore((s) => s.guildDoorOpen);
  const toggleGuildDoor = usePortfolioStore((s) => s.toggleGuildDoor);
  const openPanel = usePortfolioStore((s) => s.openPanel);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    waterfallMat.uniforms.uTime.value = reducedMotion ? 0 : t;

    if (wheelRef.current && !reducedMotion) {
      wheelRef.current.rotation.x += delta * 0.55;
    }

    // Smoothly animate double doors open/closed
    const targetLeft = guildDoorOpen ? -1.45 : 0;
    const targetRight = guildDoorOpen ? 1.45 : 0;
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(leftDoorRef.current.rotation.y, targetLeft, delta * 5);
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(rightDoorRef.current.rotation.y, targetRight, delta * 5);
    }

    // Chimney voxel smoke puffs
    smokeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const cycle = ((t * 0.35 + i * 0.25) % 1);
      mesh.position.y = 10.6 + cycle * 4.2;
      mesh.position.x = 2.6 + Math.sin(t * 0.6 + i) * 0.35 + cycle * 1.1;
      const s = 0.5 + cycle * 0.95;
      mesh.scale.set(s, s, s);
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.opacity = (1 - cycle) * 0.58;
    });

    // Waterwheel splash foam droplets
    splashRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const cycle = ((t * 1.8 + i * 0.14) % 1);
      const spread = (i - 3.5) * 0.32;
      mesh.position.set(5.45 + Math.sin(i * 2.1) * 0.25, 0.25 + Math.sin(cycle * Math.PI) * 1.15, 0.6 + spread + cycle * 0.6);
      const s = 0.32 * (1 - cycle * 0.5);
      mesh.scale.set(s, s, s);
    });
  });

  // Stepped gable roof builder (teal-copper voxel shingles with overhangs)
  const roofSteps = [0, 1, 2, 3, 4, 5, 6];

  return (
    <group position={[11.2, 0.4, 2.2]} rotation={[0, -0.56, 0]}>
      {/* ── UNEVEN MOSSY STONE FOUNDATION ── */}
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.4, 3.1, 7.2]} />
        <meshStandardMaterial map={tex.mossyStone} roughness={0.94} />
      </mesh>
      {/* Stone buttress base ledges descending into water */}
      <mesh position={[4.5, -0.1, 0.2]} receiveShadow>
        <boxGeometry args={[2.2, 2.0, 7.6]} />
        <meshStandardMaterial map={tex.darkStone} roughness={0.95} />
      </mesh>
      <mesh position={[-4.5, 0.2, 0.4]} receiveShadow>
        <boxGeometry args={[1.4, 1.6, 7.8]} />
        <meshStandardMaterial map={tex.mossyStone} roughness={0.95} />
      </mesh>
      {/* Stone entry step apron */}
      <mesh position={[0, 0.02, 4.15]} receiveShadow>
        <boxGeometry args={[4.4, 0.45, 1.5]} />
        <meshStandardMaterial map={tex.cobble} roughness={0.94} />
      </mesh>

      {/* ── WORKING ARCHED DOUBLE DOORS (Click or press E) ── */}
      <group position={[0, 1.25, 3.64]}>
        {/* Dark recessed doorway opening leading to visible furnished interior */}
        <mesh position={[0, 0.0, -0.14]}>
          <boxGeometry args={[2.45, 2.55, 0.25]} />
          <meshStandardMaterial color="#1d140c" emissive="#4d2d11" emissiveIntensity={0.45} />
        </mesh>
        {/* Stone door arch surround */}
        <mesh position={[-1.4, 0, 0.08]} castShadow>
          <boxGeometry args={[0.45, 2.7, 0.35]} />
          <meshStandardMaterial map={tex.ashlarStone} roughness={0.9} />
        </mesh>
        <mesh position={[1.4, 0, 0.08]} castShadow>
          <boxGeometry args={[0.45, 2.7, 0.35]} />
          <meshStandardMaterial map={tex.ashlarStone} roughness={0.9} />
        </mesh>
        <mesh position={[0, 1.48, 0.08]} castShadow>
          <boxGeometry args={[3.25, 0.48, 0.38]} />
          <meshStandardMaterial map={tex.ashlarStone} roughness={0.9} />
        </mesh>

        {/* Left hinged leaf */}
        <group ref={leftDoorRef} position={[-1.12, -1.15, 0.02]}>
          <mesh
            position={[0.56, 1.15, 0]}
            castShadow
            onClick={(e) => {
              e.stopPropagation();
              toggleGuildDoor();
            }}
          >
            <boxGeometry args={[1.1, 2.35, 0.14]} />
            <meshStandardMaterial map={tex.doorWood} roughness={0.85} />
          </mesh>
        </group>

        {/* Right hinged leaf */}
        <group ref={rightDoorRef} position={[1.12, -1.15, 0.02]}>
          <mesh
            position={[-0.56, 1.15, 0]}
            castShadow
            onClick={(e) => {
              e.stopPropagation();
              toggleGuildDoor();
            }}
          >
            <boxGeometry args={[1.1, 2.35, 0.14]} />
            <meshStandardMaterial map={tex.doorWood} roughness={0.85} />
          </mesh>
        </group>

        {/* Flanking glowing entry lanterns */}
        <VoxelLantern position={[-2.05, 0.65, 0.55]} scale={0.96} lightIntensity={10} lightDistance={11} />
        <VoxelLantern position={[2.05, 0.65, 0.55]} scale={0.96} />
      </group>

      {/* ── GROUND FLOOR GLOWING WINDOWS & VINES ── */}
      <GlowingWindow position={[-3.05, 1.5, 3.65]} size={[1.15, 1.35]} withFlowerbox />
      <GlowingWindow position={[3.05, 1.5, 3.65]} size={[1.15, 1.35]} withFlowerbox />
      <HangingVine position={[-3.95, 2.95, 3.7]} length={2.2} />
      <HangingVine position={[3.95, 2.95, 3.7]} length={1.9} />

      {/* ── UPPER TIMBER-FRAMED CREAM PLASTER HALL ── */}
      <mesh position={[0, 4.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.9, 3.1, 7.65]} />
        <meshStandardMaterial map={tex.plaster} roughness={0.88} />
      </mesh>
      {/* Heavy horizontal timber belt beams */}
      <mesh position={[0, 2.92, 0]} castShadow>
        <boxGeometry args={[10.35, 0.34, 8.1]} />
        <meshStandardMaterial map={tex.timber} roughness={0.9} />
      </mesh>
      <mesh position={[0, 5.86, 0]} castShadow>
        <boxGeometry args={[10.3, 0.34, 8.05]} />
        <meshStandardMaterial map={tex.timber} roughness={0.9} />
      </mesh>
      {/* Vertical corner & bay timber studs */}
      {[-4.95, -2.1, 2.1, 4.95].map((x) => (
        <mesh key={x} position={[x, 4.38, 3.84]} castShadow>
          <boxGeometry args={[0.32, 3.18, 0.24]} />
          <meshStandardMaterial map={tex.timber} roughness={0.9} />
        </mesh>
      ))}
      {[-4.95, 4.95].map((x) => (
        <mesh key={`b-${x}`} position={[x, 4.38, -3.84]} castShadow>
          <boxGeometry args={[0.32, 3.18, 0.24]} />
          <meshStandardMaterial map={tex.timber} roughness={0.9} />
        </mesh>
      ))}
      {/* Diagonal Tudor braces */}
      <mesh position={[-3.5, 4.35, 3.88]} rotation={[0, 0, 0.55]}>
        <boxGeometry args={[0.2, 2.7, 0.16]} />
        <meshStandardMaterial map={tex.timber} roughness={0.9} />
      </mesh>
      <mesh position={[3.5, 4.35, 3.88]} rotation={[0, 0, -0.55]}>
        <boxGeometry args={[0.2, 2.7, 0.16]} />
        <meshStandardMaterial map={tex.timber} roughness={0.9} />
      </mesh>

      {/* Upper glowing windows */}
      <GlowingWindow position={[-3.5, 4.35, 3.88]} size={[1.1, 1.35]} withFlowerbox />
      <GlowingWindow position={[3.5, 4.35, 3.88]} size={[1.1, 1.35]} withFlowerbox />
      <GlowingWindow position={[0, 4.35, 3.88]} size={[1.35, 1.45]} />
      {/* Side glowing windows */}
      <GlowingWindow position={[-4.98, 4.35, 1.2]} rotation={[0, -Math.PI / 2, 0]} size={[1.05, 1.3]} />
      <GlowingWindow position={[-4.98, 4.35, -1.6]} rotation={[0, -Math.PI / 2, 0]} size={[1.05, 1.3]} />
      <GlowingWindow position={[4.98, 4.35, -1.6]} rotation={[0, Math.PI / 2, 0]} size={[1.05, 1.3]} />

      {/* ── GOLDEN GEAR & COMPASS GUILD BANNER (Hero Centerpiece!) ── */}
      <group
        position={[0, 4.7, 4.36]}
        onClick={(e) => {
          e.stopPropagation();
          openPanel('guild');
        }}
      >
        <mesh position={[0, 1.5, -0.06]}>
          <boxGeometry args={[2.55, 0.2, 0.2]} />
          <meshStandardMaterial map={tex.timber} roughness={0.85} />
        </mesh>
        <mesh castShadow>
          <boxGeometry args={[2.25, 2.95, 0.1]} />
          <meshStandardMaterial
            map={tex.guildBanner}
            emissive="#f5be48"
            emissiveMap={tex.guildBanner}
            emissiveIntensity={0.48}
            roughness={0.55}
          />
        </mesh>
      </group>

      {/* ── STEEP TEAL-COPPER SHINGLED GABLE ROOF (Stepped Voxel Silhouette) ── */}
      <group position={[0, 5.95, 0]}>
        {roofSteps.map((s) => {
          const w = 11.4 - s * 1.45;
          const y = s * 0.62;
          return (
            <group key={s} position={[0, y, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[w, 0.7, 8.9]} />
                <meshStandardMaterial map={tex.tealRoof} roughness={0.68} metalness={0.18} />
              </mesh>
              {/* Front dormer plaster infill beneath gable peak */}
              {s < 5 && (
                <mesh position={[0, 0, 3.85]}>
                  <boxGeometry args={[Math.max(0.8, w - 1.5), 0.68, 0.2]} />
                  <meshStandardMaterial map={tex.plaster} roughness={0.88} />
                </mesh>
              )}
            </group>
          );
        })}
        {/* Gold roof ridge crest & decorative finials */}
        <mesh position={[0, 4.25, 0]}>
          <boxGeometry args={[1.35, 0.42, 9.2]} />
          <meshStandardMaterial color="#c89a3c" roughness={0.42} metalness={0.58} />
        </mesh>
        <mesh position={[0, 4.85, 4.4]} castShadow>
          <boxGeometry args={[0.28, 1.0, 0.28]} />
          <meshStandardMaterial color="#f2c458" roughness={0.35} metalness={0.7} />
        </mesh>
        <mesh position={[0, 4.85, -4.4]} castShadow>
          <boxGeometry args={[0.28, 1.0, 0.28]} />
          <meshStandardMaterial color="#f2c458" roughness={0.35} metalness={0.7} />
        </mesh>
        {/* Front dormer gable projection */}
        <mesh position={[0, 2.2, 4.55]} castShadow>
          <boxGeometry args={[3.4, 0.52, 1.2]} />
          <meshStandardMaterial map={tex.tealRoof} roughness={0.68} />
        </mesh>
        <GlowingWindow position={[0, 1.55, 4.02]} size={[0.92, 1.05]} />
      </group>

      {/* ── RIGHT SIDE ANNEX WING (Echoing multi-gable reference silhouette) ── */}
      <group position={[5.6, 2.6, -1.6]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.2, 5.2, 4.4]} />
          <meshStandardMaterial map={tex.plaster} roughness={0.88} />
        </mesh>
        <mesh position={[0, -1.3, 0]} castShadow>
          <boxGeometry args={[3.4, 2.6, 4.6]} />
          <meshStandardMaterial map={tex.mossyStone} roughness={0.94} />
        </mesh>
        <GlowingWindow position={[0, 1.1, 2.22]} size={[0.95, 1.15]} />
        {[0, 1, 2, 3].map((s) => (
          <mesh key={s} position={[0, 2.85 + s * 0.55, 0]} castShadow>
            <boxGeometry args={[4.1 - s * 0.72, 0.62, 5.2]} />
            <meshStandardMaterial map={tex.tealRoof} roughness={0.68} metalness={0.18} />
          </mesh>
        ))}
      </group>

      {/* ── BRICK CHIMNEY + RISING VOXEL SMOKE ── */}
      <mesh position={[2.6, 8.9, -2.0]} castShadow>
        <boxGeometry args={[1.15, 3.8, 1.15]} />
        <meshStandardMaterial map={tex.brick} roughness={0.92} />
      </mesh>
      <mesh position={[2.6, 10.85, -2.0]}>
        <boxGeometry args={[1.45, 0.35, 1.45]} />
        <meshStandardMaterial map={tex.ashlarStone} roughness={0.9} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            smokeRefs.current[i] = el;
          }}
          position={[2.6, 11.2 + i, -2.0]}
        >
          <boxGeometry args={[0.85, 0.85, 0.85]} />
          <meshStandardMaterial color="#e8edf2" transparent opacity={0.45} roughness={1} />
        </mesh>
      ))}

      {/* ── ROTATING VOXEL WATERWHEEL & CASCADING AQUEDUCT WATERFALL ── */}
      <group position={[5.65, 2.15, 1.1]}>
        {/* Wooden flume chute feeding the top of the waterwheel */}
        <mesh position={[0.1, 2.4, -2.2]} castShadow>
          <boxGeometry args={[1.2, 0.55, 4.4]} />
          <meshStandardMaterial map={tex.timber} roughness={0.9} />
        </mesh>
        {/* Falling water ribbon spilling over the wheel */}
        <mesh position={[0.18, 0.1, 0.65]} material={waterfallMat}>
          <planeGeometry args={[1.35, 4.9]} />
        </mesh>
        <mesh position={[0.18, 0.1, 0.65]} rotation={[0, Math.PI / 2, 0]} material={waterfallMat}>
          <planeGeometry args={[1.35, 4.9]} />
        </mesh>

        {/* Rotating wheel assembly */}
        <group ref={wheelRef}>
          {/* Heavy axle hub */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <boxGeometry args={[2.1, 0.62, 0.62]} />
            <meshStandardMaterial map={tex.timber} roughness={0.9} />
          </mesh>
          {/* 12 spoke arms & wooden paddle buckets */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const radius = 2.65;
            return (
              <group key={i} rotation={[angle, 0, 0]}>
                <mesh position={[0.1, radius * 0.5, 0]} castShadow>
                  <boxGeometry args={[0.18, radius, 0.22]} />
                  <meshStandardMaterial map={tex.plankDark} roughness={0.9} />
                </mesh>
                {/* Bucket paddle */}
                <mesh position={[0.1, radius, 0]} castShadow>
                  <boxGeometry args={[1.15, 0.22, 0.58]} />
                  <meshStandardMaterial map={tex.plank} roughness={0.86} />
                </mesh>
                {/* Rim chord segments on inner & outer cheeks */}
                <mesh position={[-0.45, radius - 0.12, 0]} castShadow>
                  <boxGeometry args={[0.16, 0.34, 1.48]} />
                  <meshStandardMaterial map={tex.timber} roughness={0.9} />
                </mesh>
                <mesh position={[0.65, radius - 0.12, 0]} castShadow>
                  <boxGeometry args={[0.16, 0.34, 1.48]} />
                  <meshStandardMaterial map={tex.timber} roughness={0.9} />
                </mesh>
              </group>
            );
          })}
        </group>
      </group>

      {/* Animated water splash foam cubes below the wheel */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            splashRefs.current[i] = el;
          }}
          position={[5.5, 0.4, 1.1]}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#e8fcff" transparent opacity={0.82} roughness={0.4} />
        </mesh>
      ))}

      {/* ── FURNISHED INTERIOR (Visible when doors open + clickable API Lab desk!) ── */}
      <group position={[0, 0.25, 0]}>
        {/* Interior glowing floor/table bounce (warm ambient fill inside doorway) */}
        {/* Oak API Lab desk */}
        <mesh
          position={[0, 0.72, -1.2]}
          onClick={(e) => {
            e.stopPropagation();
            openPanel('lab');
          }}
        >
          <boxGeometry args={[2.6, 0.85, 1.1]} />
          <meshStandardMaterial map={tex.plankDark} roughness={0.8} />
        </mesh>
        {/* Glowing Node.js API Lab terminal monitor */}
        <mesh
          position={[0, 1.48, -1.2]}
          onClick={(e) => {
            e.stopPropagation();
            openPanel('lab');
          }}
        >
          <boxGeometry args={[1.25, 0.78, 0.12]} />
          <meshStandardMaterial color="#102a2e" emissive="#2dd4bf" emissiveIntensity={1.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Pixel-lettered exterior guild signboard */}
      <VoxelSignpost
        position={[-3.3, 0, 5.2]}
        rotation={[0, 0.22, 0]}
        title="DEV GUILD"
        subtitle="EXPERIENCE & API LAB"
        width={2.9}
        height={0.9}
      />
    </group>
  );
}
