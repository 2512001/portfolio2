import { Link } from 'react-router-dom';
import { X, Compass, Play, ArrowUpRight, RotateCcw } from 'lucide-react';
import { DESTINATIONS } from '../../data/destinations';
import { countDiscoveries, usePortfolioStore } from '../../store/usePortfolioStore';

export function WorldMapModal() {
  const mapOpen = usePortfolioStore((s) => s.mapOpen);
  const setMapOpen = usePortfolioStore((s) => s.setMapOpen);
  const teleportTo = usePortfolioStore((s) => s.teleportTo);
  const openDestination = usePortfolioStore((s) => s.openDestination);
  const startGuidedTour = usePortfolioStore((s) => s.startGuidedTour);
  const returnToSpawn = usePortfolioStore((s) => s.returnToSpawn);
  const discoveries = usePortfolioStore((s) => s.discoveries);

  if (!mapOpen) return null;

  const progress = countDiscoveries(discoveries);

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Village map and fast travel"
      onClick={() => setMapOpen(false)}
    >
      <div className="panel-modal" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <div>
            <span className="pill pill-gold">
              <Compass size={13} /> Village Map • Press M anytime
            </span>
            <h2>Instant Travel &amp; Guided Tour</h2>
          </div>
          <button
            type="button"
            className="close-icon-btn"
            aria-label="Close map"
            onClick={() => setMapOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <div className="map-canvas" aria-label="Interactive village map">
          <svg
            viewBox="0 0 100 62"
            preserveAspectRatio="none"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          >
            <path
              d="M 2 50 Q 28 45 48 48 T 98 44"
              fill="none"
              stroke="rgba(39, 201, 190, 0.36)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <line x1="50" y1="32" x2="70" y2="34" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="1.8 1.4" />
            <line x1="50" y1="32" x2="50" y2="11" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="1.8 1.4" />
            <line x1="50" y1="32" x2="24" y2="28" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="1.8 1.4" />
            <line x1="50" y1="32" x2="28" y2="17" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="1.8 1.4" />
            <line x1="50" y1="32" x2="74" y2="17" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="1.8 1.4" />
            <line x1="50" y1="32" x2="26" y2="46" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="1.8 1.4" />
            <circle cx="50" cy="32" r="2.8" fill="rgba(45,212,191,0.5)" stroke="#fff" strokeWidth="0.6" />
          </svg>

          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              className="map-pin"
              style={{ left: `${dest.mapCoords.x}%`, top: `${dest.mapCoords.y}%` }}
              onClick={() => teleportTo(dest.arrivalPos, dest.cameraTarget)}
              title={`Travel to ${dest.landmarkName}`}
            >
              <span className="map-pin-dot" />
              <span className="map-pin-label">
                {dest.key}. {dest.shortLabel}
              </span>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button type="button" className="btn btn-gold btn-sm" onClick={startGuidedTour}>
              <Play size={14} /> Start Guided Tour (7 stops)
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={returnToSpawn}>
              <RotateCcw size={13} /> Return to spawn
            </button>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="pill pill-teal" title="Optional local session discovery count — nothing is locked!">
              Explored: {progress.count} / {progress.total}
            </span>
            <Link to="/recruiter" className="btn btn-outline btn-sm" onClick={() => setMapOpen(false)}>
              Recruiter View <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="grid-3" style={{ marginTop: '1rem' }}>
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="exhibit-box" style={{ padding: '0.8rem' }}>
              <strong style={{ fontSize: '0.86rem', color: 'var(--gold-400)' }}>
                {dest.key} · {dest.label}
              </strong>
              <p style={{ margin: '0.2rem 0 0.55rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                {dest.landmarkName}
              </p>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '0.32rem 0.6rem', fontSize: '0.72rem' }}
                  onClick={() => teleportTo(dest.arrivalPos, dest.cameraTarget)}
                >
                  Visit
                </button>
                <button
                  type="button"
                  className="btn btn-teal btn-sm"
                  style={{ padding: '0.32rem 0.6rem', fontSize: '0.72rem' }}
                  onClick={() => openDestination(dest.id)}
                >
                  Open
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
