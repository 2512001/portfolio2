import { create } from 'zustand';
import type { ZoneId } from '../data/portfolio';
import {
  DESTINATION_BY_ID,
  GUIDED_TOUR_IDS,
  SPAWN_POINT,
  type DestinationId,
  type GuildStationId,
} from '../data/destinations';

export type QualityPreset = 'auto' | 'low' | 'medium' | 'high' | 'ultra';
export type EffectiveQuality = 'low' | 'medium' | 'high' | 'ultra';
export type ViewMode = 'hero' | 'explore';
export type PanelId = ZoneId | 'lab' | 'about' | 'resume' | null;

export interface TeleportRequest {
  position: [number, number, number];
  lookAt: [number, number, number];
  nonce: number;
}

export interface NearbyPrompt {
  id: string;
  label: string;
  action:
    | 'destination'
    | 'guildDoor'
    | 'chest'
    | 'guildStation'
    | 'eduBook'
    | 'certFrame';
  destinationId?: DestinationId;
  projectId?: string;
  stationId?: GuildStationId;
  eduId?: string;
  certId?: string;
}

export interface DiscoveriesState {
  about: boolean;
  skills: boolean;
  experience: boolean;
  education: boolean;
  certifications: boolean;
  lab: boolean;
  projectsViewed: string[];
}

const DISCOVERY_STORAGE_KEY = 'crafted-by-code-discoveries-v1';

function loadDiscoveries(): DiscoveriesState {
  const empty: DiscoveriesState = {
    about: false,
    skills: false,
    experience: false,
    education: false,
    certifications: false,
    lab: false,
    projectsViewed: [],
  };
  if (typeof window === 'undefined') return empty;
  try {
    const raw = sessionStorage.getItem(DISCOVERY_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return { ...empty, ...parsed, projectsViewed: Array.isArray(parsed.projectsViewed) ? parsed.projectsViewed : [] };
  } catch {
    return empty;
  }
}

function saveDiscoveries(next: DiscoveriesState) {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(DISCOVERY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
}

function getInitialReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface PortfolioState {
  mode: ViewMode;
  skipMotion: boolean;
  reducedMotion: boolean;
  quality: QualityPreset;
  effectiveQuality: EffectiveQuality;
  soundEnabled: boolean;
  headBob: boolean;
  mouseSensitivity: number;

  mapOpen: boolean;
  mobileSectionsOpen: boolean;
  greetingOpen: boolean;
  activePanel: PanelId;
  activeDestinationId: DestinationId | null;
  activeProjectId: string | null;
  activeGuildStationId: GuildStationId | null;
  activeEduId: string | null;
  activeCertId: string | null;
  preSelectedRecipeId: string | null;

  tourActive: boolean;
  tourIndex: number;
  guildDoorOpen: boolean;
  nearbyPrompt: NearbyPrompt | null;
  pointerLocked: boolean;
  teleportRequest: TeleportRequest | null;
  walkTarget: [number, number, number] | null;
  savedPlayerPos: [number, number, number] | null;
  savedPlayerYaw: number | null;
  discoveries: DiscoveriesState;
  lastTriggerElement: HTMLElement | null;

  setMode: (mode: ViewMode) => void;
  startExploring: (skipIntro?: boolean) => void;
  returnToHero: () => void;
  returnToSpawn: () => void;
  setSkipMotion: (skip: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
  setQuality: (quality: QualityPreset) => void;
  setEffectiveQuality: (eq: EffectiveQuality) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setHeadBob: (enabled: boolean) => void;
  setMouseSensitivity: (sens: number) => void;

  setMapOpen: (open: boolean) => void;
  setMobileSectionsOpen: (open: boolean) => void;
  setGreetingOpen: (open: boolean) => void;
  openPanel: (
    panel: PanelId,
    options?: {
      projectId?: string | null;
      stationId?: GuildStationId | null;
      eduId?: string | null;
      certId?: string | null;
      recipeId?: string | null;
      destinationId?: DestinationId | null;
    },
  ) => void;
  openDestination: (id: DestinationId, opts?: { travel?: boolean; recipeId?: string | null; projectId?: string | null }) => void;
  setActiveProjectId: (projectId: string | null) => void;
  setActiveGuildStationId: (stationId: GuildStationId | null) => void;
  setActiveEduId: (eduId: string | null) => void;
  setActiveCertId: (certId: string | null) => void;
  setPreSelectedRecipeId: (recipeId: string | null) => void;

  toggleGuildDoor: () => void;
  setNearbyPrompt: (prompt: NearbyPrompt | null) => void;
  setPointerLocked: (locked: boolean) => void;
  teleportTo: (position: [number, number, number], lookAt: [number, number, number]) => void;
  setWalkTarget: (pos: [number, number, number] | null) => void;
  clearTeleport: () => void;
  savePlayerTransform: (pos: [number, number, number], yaw: number) => void;

  startGuidedTour: () => void;
  stepGuidedTour: (delta: number) => void;
  stopGuidedTour: () => void;
}

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  mode: 'hero',
  skipMotion: false,
  reducedMotion: getInitialReducedMotion(),
  quality: 'auto',
  effectiveQuality: 'high',
  soundEnabled: false,
  headBob: false,
  mouseSensitivity: 1.0,

  mapOpen: false,
  mobileSectionsOpen: false,
  greetingOpen: true,
  activePanel: null,
  activeDestinationId: null,
  activeProjectId: 'decentralized-evidence',
  activeGuildStationId: null,
  activeEduId: 'mca',
  activeCertId: 'mern-apna-college',
  preSelectedRecipeId: null,

  tourActive: false,
  tourIndex: 0,
  guildDoorOpen: false,
  nearbyPrompt: null,
  pointerLocked: false,
  teleportRequest: null,
  walkTarget: null,
  savedPlayerPos: null,
  savedPlayerYaw: null,
  discoveries: loadDiscoveries(),
  lastTriggerElement: null,

  setMode: (mode) => set({ mode }),
  startExploring: (skipIntro = false) =>
    set((state) => ({
      mode: 'explore',
      skipMotion: skipIntro || state.reducedMotion,
      mapOpen: false,
      mobileSectionsOpen: false,
      activePanel: null,
      pointerLocked: false,
      teleportRequest: state.savedPlayerPos
        ? null
        : {
            position: SPAWN_POINT.position,
            lookAt: SPAWN_POINT.lookAt,
            nonce: Date.now(),
          },
    })),
  returnToHero: () =>
    set({
      mode: 'hero',
      mapOpen: false,
      mobileSectionsOpen: false,
      activePanel: null,
      tourActive: false,
      pointerLocked: false,
      walkTarget: null,
    }),
  returnToSpawn: () =>
    set({
      mode: 'explore',
      mapOpen: false,
      mobileSectionsOpen: false,
      activePanel: null,
      tourActive: false,
      walkTarget: null,
      teleportRequest: {
        position: SPAWN_POINT.position,
        lookAt: SPAWN_POINT.lookAt,
        nonce: Date.now(),
      },
    }),
  setSkipMotion: (skipMotion) => set({ skipMotion }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion, skipMotion: reducedMotion }),
  setQuality: (quality) =>
    set((state) => ({
      quality,
      effectiveQuality: quality === 'auto' ? state.effectiveQuality : quality,
    })),
  setEffectiveQuality: (effectiveQuality) => set({ effectiveQuality }),
  setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
  setHeadBob: (headBob) => set({ headBob }),
  setMouseSensitivity: (mouseSensitivity) => set({ mouseSensitivity }),

  setMapOpen: (mapOpen) =>
    set((state) => {
      if (mapOpen && typeof document !== 'undefined' && document.pointerLockElement) {
        document.exitPointerLock();
      }
      return {
        mapOpen,
        mobileSectionsOpen: false,
        activePanel: mapOpen ? null : state.activePanel,
        walkTarget: mapOpen ? null : state.walkTarget,
      };
    }),
  setMobileSectionsOpen: (mobileSectionsOpen) => set({ mobileSectionsOpen }),
  setGreetingOpen: (greetingOpen) => set({ greetingOpen }),

  openPanel: (panel, options) => {
    const prevTrigger =
      panel && typeof document !== 'undefined' && document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    if (panel && typeof document !== 'undefined' && document.pointerLockElement) {
      document.exitPointerLock();
    }

    set((state) => {
      const nextDiscoveries = { ...state.discoveries };
      if (panel === 'about') nextDiscoveries.about = true;
      if (panel === 'workshop') nextDiscoveries.skills = true;
      if (panel === 'guild') nextDiscoveries.experience = true;
      if (panel === 'library') nextDiscoveries.education = true;
      if (panel === 'gallery') nextDiscoveries.certifications = true;
      if (panel === 'lab') nextDiscoveries.lab = true;
      if (panel === 'castle') {
        const pid = options?.projectId ?? state.activeProjectId ?? 'decentralized-evidence';
        if (!nextDiscoveries.projectsViewed.includes(pid)) {
          nextDiscoveries.projectsViewed = [...nextDiscoveries.projectsViewed, pid];
        }
      }
      if (panel) saveDiscoveries(nextDiscoveries);

      if (!panel && state.lastTriggerElement) {
        requestAnimationFrame(() => state.lastTriggerElement?.focus?.());
      }

      return {
        activePanel: panel,
        activeDestinationId: options?.destinationId ?? state.activeDestinationId,
        mapOpen: false,
        mobileSectionsOpen: false,
        walkTarget: panel ? null : state.walkTarget,
        activeProjectId: options?.projectId !== undefined ? options.projectId : state.activeProjectId,
        activeGuildStationId:
          options?.stationId !== undefined ? options.stationId : panel === null ? null : state.activeGuildStationId,
        activeEduId: options?.eduId !== undefined ? options.eduId : state.activeEduId,
        activeCertId: options?.certId !== undefined ? options.certId : state.activeCertId,
        preSelectedRecipeId:
          options?.recipeId !== undefined ? options.recipeId : panel === null ? null : state.preSelectedRecipeId,
        discoveries: nextDiscoveries,
        lastTriggerElement: panel ? prevTrigger : null,
      };
    });
  },

  openDestination: (id, opts) => {
    const dest = DESTINATION_BY_ID[id];
    if (!dest) return;
    if (opts?.travel) {
      get().teleportTo(dest.arrivalPos, dest.cameraTarget);
    }
    set({ activeDestinationId: id, mode: 'explore' });
    get().openPanel(dest.panelId, {
      destinationId: id,
      recipeId: opts?.recipeId,
      projectId: opts?.projectId,
    });
  },

  setActiveProjectId: (projectId) =>
    set((state) => {
      const next = { ...state.discoveries };
      if (projectId && !next.projectsViewed.includes(projectId)) {
        next.projectsViewed = [...next.projectsViewed, projectId];
        saveDiscoveries(next);
      }
      return { activeProjectId: projectId, discoveries: next };
    }),
  setActiveGuildStationId: (activeGuildStationId) => set({ activeGuildStationId }),
  setActiveEduId: (activeEduId) => set({ activeEduId }),
  setActiveCertId: (activeCertId) => set({ activeCertId }),
  setPreSelectedRecipeId: (preSelectedRecipeId) => set({ preSelectedRecipeId }),

  toggleGuildDoor: () => set((state) => ({ guildDoorOpen: !state.guildDoorOpen })),
  setNearbyPrompt: (nearbyPrompt) => set({ nearbyPrompt }),
  setPointerLocked: (pointerLocked) => set({ pointerLocked }),
  teleportTo: (position, lookAt) =>
    set({
      mode: 'explore',
      mapOpen: false,
      mobileSectionsOpen: false,
      walkTarget: null,
      teleportRequest: { position, lookAt, nonce: Date.now() },
    }),
  setWalkTarget: (walkTarget) => set({ walkTarget }),
  clearTeleport: () => set({ teleportRequest: null }),
  savePlayerTransform: (savedPlayerPos, savedPlayerYaw) => set({ savedPlayerPos, savedPlayerYaw }),

  startGuidedTour: () => {
    const firstDest = DESTINATION_BY_ID[GUIDED_TOUR_IDS[0]];
    set({
      mode: 'explore',
      tourActive: true,
      tourIndex: 0,
      mapOpen: false,
      mobileSectionsOpen: false,
      activePanel: null,
      greetingOpen: false,
      activeDestinationId: firstDest.id,
      teleportRequest: {
        position: firstDest.arrivalPos,
        lookAt: firstDest.cameraTarget,
        nonce: Date.now(),
      },
    });
  },
  stepGuidedTour: (delta) =>
    set((state) => {
      const nextIndex = (state.tourIndex + delta + GUIDED_TOUR_IDS.length) % GUIDED_TOUR_IDS.length;
      const dest = DESTINATION_BY_ID[GUIDED_TOUR_IDS[nextIndex]];
      return {
        tourIndex: nextIndex,
        activeDestinationId: dest.id,
        teleportRequest: {
          position: dest.arrivalPos,
          lookAt: dest.cameraTarget,
          nonce: Date.now(),
        },
      };
    }),
  stopGuidedTour: () => set({ tourActive: false }),
}));

export function countDiscoveries(d: DiscoveriesState): { count: number; total: number } {
  let count = 0;
  if (d.about) count++;
  if (d.skills) count++;
  if (d.projectsViewed.length >= 3) count++;
  if (d.experience) count++;
  if (d.education) count++;
  if (d.certifications) count++;
  if (d.lab) count++;
  return { count, total: 7 };
}
