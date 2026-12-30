import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Map as MapIcon,
  Volume2,
  VolumeX,
  EyeOff,
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowRight,
  Server,
  Briefcase,
  Sparkles,
  User,
  Code2,
  FolderGit2,
  BookOpen,
  Award,
  Mail,
  FileText,
  Menu,
  RotateCcw,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { DESTINATIONS, DESTINATION_BY_ID, GUIDED_TOUR_IDS, type DestinationId } from '../data/destinations';
import { countDiscoveries, usePortfolioStore, type QualityPreset } from '../store/usePortfolioStore';
import { LandmarkModal } from '../components/world/LandmarkModal';
import { WorldMapModal } from '../components/world/WorldMapModal';
import { touchInput } from '../scene/player/PlayerController';

// Lazy-load heavy 3D chunk so /recruiter, /projects/*, /lab, and /resume stay ultra-lightweight!
const VillageScene = lazy(() => import('../scene/VillageScene'));

const DEST_ICONS: Record<DestinationId, React.ReactNode> = {
  about: <User size={15} />,
  skills: <Code2 size={15} />,
  projects: <FolderGit2 size={15} />,
  experience: <Briefcase size={15} />,
  education: <BookOpen size={15} />,
  certifications: <Award size={15} />,
  lab: <Server size={15} />,
  contact: <Mail size={15} />,
  resume: <FileText size={15} />,
};

export function WorldPage() {
  const mode = usePortfolioStore((s) => s.mode);
  const startExploring = usePortfolioStore((s) => s.startExploring);
  const returnToHero = usePortfolioStore((s) => s.returnToHero);
  const returnToSpawn = usePortfolioStore((s) => s.returnToSpawn);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const setReducedMotion = usePortfolioStore((s) => s.setReducedMotion);
  const quality = usePortfolioStore((s) => s.quality);
  const effectiveQuality = usePortfolioStore((s) => s.effectiveQuality);
  const setQuality = usePortfolioStore((s) => s.setQuality);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);
  const setSoundEnabled = usePortfolioStore((s) => s.setSoundEnabled);
  const mapOpen = usePortfolioStore((s) => s.mapOpen);
  const setMapOpen = usePortfolioStore((s) => s.setMapOpen);
  const mobileSectionsOpen = usePortfolioStore((s) => s.mobileSectionsOpen);
  const setMobileSectionsOpen = usePortfolioStore((s) => s.setMobileSectionsOpen);
  const greetingOpen = usePortfolioStore((s) => s.greetingOpen);
  const setGreetingOpen = usePortfolioStore((s) => s.setGreetingOpen);
  const activePanel = usePortfolioStore((s) => s.activePanel);
  const activeDestinationId = usePortfolioStore((s) => s.activeDestinationId);
  const openDestination = usePortfolioStore((s) => s.openDestination);
  const toggleGuildDoor = usePortfolioStore((s) => s.toggleGuildDoor);
  const nearbyPrompt = usePortfolioStore((s) => s.nearbyPrompt);
  const tourActive = usePortfolioStore((s) => s.tourActive);
  const tourIndex = usePortfolioStore((s) => s.tourIndex);
  const stepGuidedTour = usePortfolioStore((s) => s.stepGuidedTour);
  const stopGuidedTour = usePortfolioStore((s) => s.stopGuidedTour);
  const startGuidedTour = usePortfolioStore((s) => s.startGuidedTour);
  const teleportTo = usePortfolioStore((s) => s.teleportTo);
  const discoveries = usePortfolioStore((s) => s.discoveries);

  const [sceneReady, setSceneReady] = useState(false);
  const joystickRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncLock = () => {
      const isMobileHero = window.innerWidth <= 640 && mode === 'hero';
      if (isMobileHero) document.body.classList.remove('world-locked');
      else document.body.classList.add('world-locked');
    };
    syncLock();
    window.addEventListener('resize', syncLock);
    return () => {
      window.removeEventListener('resize', syncLock);
      document.body.classList.remove('world-locked');
    };
  }, [mode]);

  const handleInteractClick = () => {
    if (!nearbyPrompt) return;
    if (nearbyPrompt.action === 'guildDoor') toggleGuildDoor();
    else if (nearbyPrompt.destinationId) openDestination(nearbyPrompt.destinationId);
  };

  const updateJoystick = (clientX: number, clientY: number) => {
    const rect = joystickRef.current?.getBoundingClientRect();
    if (!rect || !thumbRef.current) return;
    const maxR = rect.width * 0.36;
    let dx = clientX - (rect.left + rect.width / 2);
    let dy = clientY - (rect.top + rect.height / 2);
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    touchInput.moveX = dx / maxR;
    touchInput.moveY = dy / maxR;
    thumbRef.current.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
  };

  const resetJoystick = () => {
    touchInput.moveX = 0;
    touchInput.moveY = 0;
    if (thumbRef.current) thumbRef.current.style.transform = 'translate(-50%, -50%)';
  };

  const tourDest = DESTINATION_BY_ID[GUIDED_TOUR_IDS[tourIndex] ?? GUIDED_TOUR_IDS[0]];
  const progress = countDiscoveries(discoveries);

  return (
    <div className={`world-shell ${mode === 'hero' ? 'hero-mobile-mode' : ''}`}>
      {/* ── HERO HEADER ── */}
      {mode === 'hero' && (
        <header className="hero-header">
          <Link to="/" aria-label="Crafted by Code home" className="dg-monogram">
            <span>D</span>
            <span>G</span>
          </Link>
          <nav className="hero-nav" aria-label="Primary navigation">
            <Link to="/recruiter#experience">Experience</Link>
            <Link to="/recruiter#projects">Projects</Link>
            <Link to="/resume">Résumé</Link>
            <a href={PORTFOLIO.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <Link to="/recruiter#contact">Contact</Link>
          </nav>
        </header>
      )}

      {/* ── HERO LEFT-THIRD HTML INTRODUCTION ── */}
      {mode === 'hero' && (
        <section className="hero-content" aria-label="Introduction">
          <h1 className="hero-title">
            Deepak
            <br />
            Goswami
          </h1>
          <p className="hero-subtitle">Node.js &amp; Full-Stack Developer</p>
          <p className="hero-copy">{PORTFOLIO.heroIntro}</p>

          <div className="hero-actions">
            <Link to="/recruiter" className="btn btn-gold">
              Recruiter View
            </Link>
            <button type="button" className="btn btn-outline" onClick={() => startExploring(false)}>
              Explore the village
            </button>
          </div>

          <div className="hero-quick-links">
            <button type="button" onClick={() => startExploring(true)}>
              Skip camera motion
            </button>
            <span aria-hidden="true" style={{ opacity: 0.45 }}>•</span>
            <Link to="/lab">
              <Server size={13} /> Open API Lab
            </Link>
            <span aria-hidden="true" style={{ opacity: 0.45 }}>•</span>
            <button type="button" onClick={startGuidedTour}>
              <Compass size={13} /> Guided tour
            </button>
          </div>
        </section>
      )}

      {/* ── 3D VOXEL VILLAGE CANVAS (Lazy-loaded, zero-block on Recruiter View) ── */}
      <div className="world-canvas-layer">
        <Suspense
          fallback={
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(180deg, #1b344c 0%, #0d1620 100%)',
              }}
            >
              <div className="scene-loading-pill">Loading 3D voxel village…</div>
            </div>
          }
        >
          <VillageScene onReady={() => setSceneReady(true)} />
        </Suspense>
      </div>

      {mode === 'hero' && <div className="hero-scrim" aria-hidden="true" />}

      {/* ── HERO BOTTOM STATUS BAR ── */}
      {mode === 'hero' && (
        <footer className="hero-footer-bar">
          <div className="world-badge">
            <span className="world-badge-dot" />
            <span>{sceneReady ? 'Crafted by Code · Golden Hour' : 'Preparing golden-hour scene…'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="hud-btn"
              onClick={() => setSoundEnabled(!soundEnabled)}
              aria-label={soundEnabled ? 'Mute ambient audio' : 'Enable ambient audio'}
            >
              {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              {soundEnabled ? 'Sound on' : 'Sound off'}
            </button>
            <Link to="/recruiter" className="hud-btn">
              <Briefcase size={14} /> Fast Recruiter View
            </Link>
          </div>
        </footer>
      )}

      {/* ── EXPLORE MODE HUD (Interactive Résumé!) ── */}
      {mode === 'explore' && (
        <div className="hud-layer">
          <div className="hud-topbar hud-interactive">
            <div className="hud-chip-group">
              <button type="button" className="hud-btn" onClick={returnToHero}>
                ← Intro
              </button>
              <button
                type="button"
                className="hud-btn"
                title="Compact identity — click to open About Me"
                onClick={() => openDestination('about')}
              >
                <strong>Deepak</strong>
                <span className="hud-role-pill">Node.js Dev</span>
              </button>
              <button type="button" className={`hud-btn ${mapOpen ? 'active' : ''}`} onClick={() => setMapOpen(true)}>
                <MapIcon size={14} /> Map (M)
              </button>
              <button
                type="button"
                className={`hud-btn ${tourActive ? 'active' : ''}`}
                onClick={() => (tourActive ? stopGuidedTour() : startGuidedTour())}
              >
                <Sparkles size={14} /> {tourActive ? 'Exit Tour' : 'Tour'}
              </button>
              <button
                type="button"
                className="hud-btn"
                title="Optional local session discovery count"
                onClick={() => setMapOpen(true)}
              >
                {progress.count}/{progress.total}
              </button>
            </div>

            <div className="hud-chip-group">
              <button type="button" className="hud-btn" title="Return to bridge spawn" onClick={returnToSpawn}>
                <RotateCcw size={13} />
              </button>
              <select
                className="hud-select"
                aria-label="Graphics quality preset"
                value={quality}
                onChange={(e) => setQuality(e.target.value as QualityPreset)}
                title={quality === 'auto' ? `Auto (currently ${effectiveQuality})` : undefined}
              >
                <option value="auto">Auto ({effectiveQuality})</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="ultra">Ultra</option>
              </select>
              <button
                type="button"
                className="hud-btn"
                onClick={() => setReducedMotion(!reducedMotion)}
                title="Toggle reduced motion"
                aria-label="Toggle reduced motion"
              >
                {reducedMotion ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
              <button
                type="button"
                className="hud-btn"
                onClick={() => setSoundEnabled(!soundEnabled)}
                aria-label={soundEnabled ? 'Mute ambient sound' : 'Play ambient sound'}
              >
                {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              </button>
              <Link to="/recruiter" className="hud-btn">
                Recruiter <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Center reticle (only when no overlay is open) */}
          {!mapOpen && !activePanel && !tourActive && !greetingOpen && <div className="hud-crosshair" aria-hidden="true" />}

          {/* Dismissible First-Minute Deepak Guide Speech Bubble */}
          {greetingOpen && !activePanel && !mapOpen && !tourActive && (
            <div className="guide-bubble hud-interactive" role="region" aria-label="Deepak guide greeting">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.6rem' }}>
                <span className="pill pill-gold">Deepak · Bridge Guide</span>
                <button
                  type="button"
                  className="close-icon-btn"
                  style={{ width: '28px', height: '28px' }}
                  aria-label="Dismiss greeting"
                  onClick={() => setGreetingOpen(false)}
                >
                  <X size={14} />
                </button>
              </div>
              <p style={{ margin: '0.6rem 0 0', fontSize: '0.9rem', lineHeight: 1.52, color: 'var(--text-primary)' }}>
                Hi, I’m Deepak. I built APIs at Nimap Infotech. Want to craft a real-time chat app or see how I worked with Node.js?
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.42rem', marginTop: '0.8rem' }}>
                <button
                  type="button"
                  className="btn btn-gold btn-sm"
                  onClick={() => {
                    setGreetingOpen(false);
                    openDestination('skills', { recipeId: 'realtime-chat' });
                  }}
                >
                  Craft an app
                </button>
                <button
                  type="button"
                  className="btn btn-teal btn-sm"
                  onClick={() => {
                    setGreetingOpen(false);
                    openDestination('projects');
                  }}
                >
                  View projects
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setGreetingOpen(false);
                    openDestination('experience');
                  }}
                >
                  My internship
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setGreetingOpen(false);
                    startGuidedTour();
                  }}
                >
                  Guided tour
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setGreetingOpen(false)}
                >
                  Explore freely
                </button>
              </div>
            </div>
          )}

          {/* 7-Stop Guided Tour Banner */}
          {tourActive && (
            <div className="tour-banner hud-interactive">
              <div>
                <span className="pill pill-gold">
                  Stop {tourIndex + 1} / {GUIDED_TOUR_IDS.length} · {tourDest.landmarkName}
                </span>
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {tourDest.shortFact}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', flexShrink: 0 }}>
                <button type="button" className="hud-btn" aria-label="Previous stop" onClick={() => stepGuidedTour(-1)}>
                  <ChevronLeft size={15} /> Back
                </button>
                <button type="button" className="btn btn-gold btn-sm" onClick={() => openDestination(tourDest.id)}>
                  Open {tourDest.shortLabel}
                </button>
                <button type="button" className="hud-btn" aria-label="Next stop" onClick={() => stepGuidedTour(1)}>
                  Next <ChevronRight size={15} />
                </button>
                <button
                  type="button"
                  className="hud-btn"
                  title="Skip travel and open directly"
                  onClick={() => {
                    stopGuidedTour();
                    teleportTo(tourDest.arrivalPos, tourDest.cameraTarget);
                  }}
                >
                  Exit
                </button>
              </div>
            </div>
          )}

          {/* Contextual Interact Prompt (hidden while greeting speech bubble is open so buttons never overlap!) */}
          {nearbyPrompt && !mapOpen && !activePanel && !tourActive && !greetingOpen && (
            <button type="button" className="hud-interact-prompt hud-interactive" onClick={handleInteractClick}>
              <span className="key-cap">E</span>
              <span>{nearbyPrompt.label}</span>
            </button>
          )}

          {/* Compact Bottom 1–9 Hotbar (Desktop) */}
          {!mapOpen && !activePanel && (
            <nav className="hotbar hud-interactive" aria-label="Village sections hotbar">
              {DESTINATIONS.map((dest) => {
                const isActive = activeDestinationId === dest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    className={`hotbar-slot ${isActive ? 'active' : ''}`}
                    title={`${dest.key} · ${dest.label} — ${dest.worldInteraction}`}
                    onClick={() => openDestination(dest.id)}
                  >
                    <span className="hotbar-key">{dest.key}</span>
                    {DEST_ICONS[dest.id]}
                    <span className="hotbar-label">{dest.shortLabel}</span>
                  </button>
                );
              })}
            </nav>
          )}

          {/* Mobile Sections Trigger + Thumb-Friendly Drawer */}
          <div className="mobile-sections-bar hud-interactive">
            <button type="button" className="btn btn-gold btn-sm" onClick={() => setMobileSectionsOpen(true)}>
              <Menu size={15} /> Sections (9)
            </button>
            <button type="button" className="hud-btn" onClick={() => setMapOpen(true)}>
              <MapIcon size={14} /> Map
            </button>
          </div>

          {mobileSectionsOpen && (
            <div className="overlay-backdrop hud-interactive" onClick={() => setMobileSectionsOpen(false)}>
              <div className="panel-modal" style={{ maxWidth: '420px' }} onClick={(e) => e.stopPropagation()}>
                <div className="panel-header">
                  <div>
                    <span className="pill pill-gold">All 9 Sections</span>
                    <h2 style={{ fontSize: '1.25rem' }}>Jump to section</h2>
                  </div>
                  <button
                    type="button"
                    className="close-icon-btn"
                    aria-label="Close sections menu"
                    onClick={() => setMobileSectionsOpen(false)}
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr', gap: '0.55rem' }}>
                  {DESTINATIONS.map((dest) => (
                    <button
                      key={dest.id}
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ justifyContent: 'flex-start', padding: '0.68rem 0.78rem' }}
                      onClick={() => openDestination(dest.id)}
                    >
                      {DEST_ICONS[dest.id]}
                      <span>{dest.key}. {dest.shortLabel}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Mobile Touch Controls */}
          <div className={`touch-controls ${!mapOpen && !activePanel && !mobileSectionsOpen ? 'enabled' : ''}`}>
            <div
              ref={joystickRef}
              className="touch-joystick"
              onTouchStart={(e) => updateJoystick(e.touches[0].clientX, e.touches[0].clientY)}
              onTouchMove={(e) => updateJoystick(e.touches[0].clientX, e.touches[0].clientY)}
              onTouchEnd={resetJoystick}
              onTouchCancel={resetJoystick}
              aria-label="Movement joystick"
            >
              <div ref={thumbRef} className="touch-thumb" />
            </div>
            <div className="touch-actions">
              {nearbyPrompt && (
                <button type="button" className="touch-action-btn" onClick={handleInteractClick}>
                  Interact
                </button>
              )}
              <button
                type="button"
                className="touch-action-btn"
                onClick={() => {
                  touchInput.jump = true;
                }}
              >
                Jump
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Modals */}
      <LandmarkModal />
      <WorldMapModal />
    </div>
  );
}
