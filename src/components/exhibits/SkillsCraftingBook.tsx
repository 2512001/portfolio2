import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, RotateCcw, ArrowRight, CheckCircle2, HelpCircle, Wand2 } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import { usePortfolioStore } from '../../store/usePortfolioStore';

export interface CraftingRecipe {
  id: string;
  result: string;
  ingredients: string[];
  roles: Record<string, string>;
  learningNote: string;
  extraNote?: string;
  actionLabel: string;
  actionRoute?: string;
  actionPanel?: { panel: 'guild' | 'castle' | 'lab'; projectId?: string };
}

const ALL_TILES = [
  'Node.js',
  'Express.js',
  'MongoDB',
  'JWT',
  'React.js',
  'Socket.IO',
  'Gemini API',
  'MERN',
  'IPFS',
  'Blockchain',
];

export const CRAFTING_RECIPES: CraftingRecipe[] = [
  {
    id: 'rest-api',
    result: 'REST API',
    ingredients: ['Node.js', 'Express.js', 'MongoDB'],
    roles: {
      'Node.js': 'Runs the backend JavaScript service runtime.',
      'Express.js': 'Defines routes, middleware, validation, and HTTP responses.',
      MongoDB: 'Stores application documents and records persistently.',
    },
    learningNote:
      'Teaching example: Express handles incoming routes, Node runs the service, and MongoDB stores records.',
    actionLabel: 'Open Social Media case study',
    actionRoute: '/projects/social-media',
    actionPanel: { panel: 'castle', projectId: 'social-media' },
  },
  {
    id: 'protected-route',
    result: 'Protected Route',
    ingredients: ['Express.js', 'JWT'],
    roles: {
      'Express.js': 'Executes authentication middleware before route handlers.',
      JWT: 'Signs and verifies claims so only valid tokens pass through.',
    },
    learningNote:
      'Teaching example: Express middleware inspects and verifies the JWT before a request reaches the protected handler.',
    actionLabel: 'Open Nimap Infotech experience',
    actionRoute: '/recruiter#experience',
    actionPanel: { panel: 'guild' },
  },
  {
    id: 'realtime-chat',
    result: 'Real-Time Chat',
    ingredients: ['React.js', 'Node.js', 'Socket.IO'],
    roles: {
      'React.js': 'Renders the responsive messaging interface and live state.',
      'Node.js': 'Hosts the persistent server managing connected sockets.',
      'Socket.IO': 'Pushes messages bidirectionally between connected peers.',
    },
    learningNote:
      'Teaching example: Send a sample message between two panes and see how Socket.IO delivers instant updates.',
    actionLabel: 'Try two-pane messaging demo',
    actionRoute: '/projects/social-media',
    actionPanel: { panel: 'castle', projectId: 'social-media' },
  },
  {
    id: 'ai-chatbot',
    result: 'AI Chatbot',
    ingredients: ['React.js', 'Gemini API'],
    roles: {
      'React.js': 'Collects prompts, tracks turn state, and renders replies dynamically.',
      'Gemini API': 'Generates responses via a server-side proxy so API keys stay secret.',
    },
    learningNote:
      'Teaching example: Follow a prompt from React input through the server-side proxy to the rendered reply.',
    actionLabel: 'Open labeled chatbot example',
    actionRoute: '/projects/ai-chatbot',
    actionPanel: { panel: 'castle', projectId: 'ai-chatbot' },
  },
  {
    id: 'evidence-management',
    result: 'Evidence Management',
    ingredients: ['MERN', 'IPFS', 'Blockchain'],
    roles: {
      MERN: 'MongoDB + Express.js + React.js + Node.js power the full-stack platform.',
      IPFS: 'Stores encrypted evidence files via content-addressed storage.',
      Blockchain: 'Records integrity proofs to help detect file tampering.',
    },
    extraNote: 'MERN expands into four core technologies: MongoDB, Express.js, React.js, and Node.js.',
    learningNote:
      'Teaching example: Combine encrypted storage with integrity hashes — and remember a hash alone cannot prove an event itself was genuine.',
    actionLabel: 'Open file integrity simulation',
    actionRoute: '/projects/decentralized-evidence',
    actionPanel: { panel: 'castle', projectId: 'decentralized-evidence' },
  },
];

export function SkillsCraftingBook({
  inWorld = false,
  initialRecipeId = null,
}: {
  inWorld?: boolean;
  initialRecipeId?: string | null;
}) {
  const openPanel = usePortfolioStore((s) => s.openPanel);
  const [selectedSkillGroup, setSelectedSkillGroup] = useState(PORTFOLIO.skillGroups[0].id);
  const [activeRecipeId, setActiveRecipeId] = useState<string>(initialRecipeId || CRAFTING_RECIPES[0].id);
  const [picked, setPicked] = useState<string[]>([]);
  const [crafting, setCrafting] = useState(false);
  const [crafted, setCrafted] = useState(false);

  useEffect(() => {
    if (initialRecipeId) {
      setActiveRecipeId(initialRecipeId);
      setPicked([]);
      setCrafted(false);
    }
  }, [initialRecipeId]);

  const activeRecipe = CRAFTING_RECIPES.find((r) => r.id === activeRecipeId) ?? CRAFTING_RECIPES[0];
  const activeGroup = PORTFOLIO.skillGroups.find((g) => g.id === selectedSkillGroup) ?? PORTFOLIO.skillGroups[0];

  const missing = activeRecipe.ingredients.filter((i) => !picked.includes(i));
  const extra = picked.filter((i) => !activeRecipe.ingredients.includes(i));
  const isReady = missing.length === 0 && extra.length === 0;

  const toggleTile = (tile: string) => {
    setCrafted(false);
    setPicked((prev) => (prev.includes(tile) ? prev.filter((t) => t !== tile) : [...prev, tile]));
  };

  const handleCraft = (overridePicked?: string[]) => {
    const items = overridePicked ?? picked;
    const ok =
      activeRecipe.ingredients.every((i) => items.includes(i)) &&
      items.every((i) => activeRecipe.ingredients.includes(i));
    if (!ok) return;
    setCrafting(true);
    setCrafted(false);
    window.setTimeout(() => {
      setCrafting(false);
      setCrafted(true);
    }, 340);
  };

  const handleAutoCraft = () => {
    const next = [...activeRecipe.ingredients];
    setPicked(next);
    handleCraft(next);
  };

  const handleSelectRecipe = (id: string) => {
    setActiveRecipeId(id);
    setPicked([]);
    setCrafted(false);
    setCrafting(false);
  };

  const handleReset = () => {
    setPicked([]);
    setCrafted(false);
    setCrafting(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Left Column: Full Evidence-Backed Skills List */}
        <div className="exhibit-box">
          <div style={{ marginBottom: '0.7rem' }}>
            <span className="pill">Full Skills Inventory</span>
            <h3 style={{ margin: '0.45rem 0 0.2rem', fontSize: '1.08rem' }}>Skills &amp; Evidence</h3>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              No percentage bars or invented proficiency ratings.
            </p>
          </div>
          <div className="tab-strip" role="tablist" aria-label="Skill categories">
            {PORTFOLIO.skillGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={g.id === activeGroup.id}
                className={`tab-btn ${g.id === activeGroup.id ? 'active' : ''}`}
                style={{ padding: '0.35rem 0.65rem', fontSize: '0.76rem' }}
                onClick={() => setSelectedSkillGroup(g.id)}
              >
                {g.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {activeGroup.skills.map((s) => (
              <div
                key={s.name}
                style={{
                  padding: '0.68rem 0.8rem',
                  borderRadius: '9px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.09)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <strong style={{ fontSize: '0.9rem' }}>{s.name}</strong>
                  {s.link && (
                    <Link to={s.link.href} style={{ fontSize: '0.74rem' }}>
                      {s.link.label} →
                    </Link>
                  )}
                </div>
                {s.evidence && (
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                    {s.evidence}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive 5-Outcome Recipe Book */}
        <div className="exhibit-box" style={{ borderColor: 'rgba(242,185,73,0.34)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', flexWrap: 'wrap' }}>
            <div>
              <span className="pill pill-gold">
                <Sparkles size={12} /> Recipe Book · 5 Teaching Outcomes
              </span>
              <h3 style={{ margin: '0.45rem 0 0.2rem', fontSize: '1.08rem' }}>Craft a Stack</h3>
            </div>
            <button type="button" className="btn btn-gold btn-sm" onClick={handleAutoCraft}>
              <Wand2 size={13} /> Auto-craft
            </button>
          </div>

          <div className="tab-strip" role="tablist" aria-label="Crafting recipes" style={{ marginTop: '0.65rem' }}>
            {CRAFTING_RECIPES.map((r) => (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={r.id === activeRecipe.id}
                className={`tab-btn ${r.id === activeRecipe.id ? 'active' : ''}`}
                style={{ padding: '0.35rem 0.65rem', fontSize: '0.76rem' }}
                onClick={() => handleSelectRecipe(r.id)}
              >
                {r.result}
              </button>
            ))}
          </div>

          <p style={{ margin: '0 0 0.6rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Needed for <strong style={{ color: 'var(--gold-400)' }}>{activeRecipe.result}</strong>:{' '}
            {activeRecipe.ingredients.join(' + ')}
          </p>

          {/* Clickable / Keyboard-accessible Ingredient Tiles */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.42rem' }}>
            {ALL_TILES.map((tile) => {
              const isSelected = picked.includes(tile);
              const isHinted = activeRecipe.ingredients.includes(tile);
              return (
                <button
                  key={tile}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleTile(tile)}
                  className="craft-tile"
                  data-selected={isSelected ? 'true' : 'false'}
                  data-hint={isHinted ? 'true' : 'false'}
                >
                  {tile}
                </button>
              );
            })}
          </div>

          {/* Gentle missing-ingredient helper & actions */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.8rem' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <HelpCircle size={13} />
              {isReady
                ? 'All ingredients matched — ready to craft!'
                : missing.length > 0
                  ? `Still needed: ${missing.join(', ')}`
                  : `Remove extra: ${extra.join(', ')}`}
            </div>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
                <RotateCcw size={13} /> Reset
              </button>
              <button
                type="button"
                disabled={!isReady || crafting}
                className="btn btn-gold btn-sm"
                onClick={() => handleCraft()}
              >
                {crafting ? 'Crafting…' : 'Craft'}
              </button>
            </div>
          </div>

          {/* Crafted Result Reveal */}
          {crafted && (
            <div
              className="craft-result-card"
              role="status"
              aria-live="polite"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--ok)', fontWeight: 700, fontSize: '0.94rem' }}>
                <CheckCircle2 size={17} /> Crafted: {activeRecipe.result}
              </div>
              <p style={{ margin: '0.4rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {activeRecipe.learningNote}
              </p>
              {activeRecipe.extraNote && (
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--teal-300)' }}>
                  {activeRecipe.extraNote}
                </p>
              )}
              <ul style={{ margin: '0.55rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {activeRecipe.ingredients.map((ing) => (
                  <li key={ing}>
                    <strong style={{ color: '#fff' }}>{ing}:</strong> {activeRecipe.roles[ing]}
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.75rem' }}>
                {inWorld && activeRecipe.actionPanel ? (
                  <button
                    type="button"
                    className="btn btn-teal btn-sm"
                    onClick={() =>
                      openPanel(activeRecipe.actionPanel!.panel, {
                        projectId: activeRecipe.actionPanel!.projectId,
                      })
                    }
                  >
                    {activeRecipe.actionLabel} <ArrowRight size={13} />
                  </button>
                ) : (
                  activeRecipe.actionRoute && (
                    <Link to={activeRecipe.actionRoute} className="btn btn-teal btn-sm">
                      {activeRecipe.actionLabel} <ArrowRight size={13} />
                    </Link>
                  )
                )}
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    const nextIdx = (CRAFTING_RECIPES.findIndex((r) => r.id === activeRecipe.id) + 1) % CRAFTING_RECIPES.length;
                    handleSelectRecipe(CRAFTING_RECIPES[nextIdx].id);
                  }}
                >
                  Try another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
