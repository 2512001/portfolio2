import { useState } from 'react';
import { Play, ServerCrash, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';

interface TraceStage {
  name: string;
  detail: string;
  status: 'ok' | 'error' | 'skipped';
  durationMs: number;
}

interface LabResult {
  requestPath: string;
  status: number;
  clientRttMs: number;
  explanation: string;
  body: unknown;
  stages: TraceStage[];
  serverTotalMs?: number;
  offline?: boolean;
}

const EXAMPLES = [
  {
    id: 'list',
    label: 'Paginated list (200)',
    method: 'GET',
    path: '/api/demo/projects?page=1&limit=2',
    explanation:
      'Returns page 1 with limit 2 from read-only synthetic project records, along with pagination metadata (total, totalPages, hasNextPage).',
  },
  {
    id: 'detail',
    label: 'Detail lookup (200)',
    method: 'GET',
    path: '/api/demo/projects/social-media',
    explanation:
      'Validates the route slug format, locates the matching synthetic project record, and returns HTTP 200 JSON.',
  },
  {
    id: 'not-found',
    label: 'Unknown ID (404)',
    method: 'GET',
    path: '/api/demo/projects/does-not-exist',
    explanation:
      'Slug format is valid so validation passes, then the lookup finds no record and responds with HTTP 404 Not Found and available IDs.',
  },
  {
    id: 'invalid-page',
    label: 'Invalid page (400)',
    method: 'GET',
    path: '/api/demo/projects?page=0&limit=2',
    explanation:
      'Input validation rejects page=0 before the data handler runs, returning HTTP 400 Bad Request with clear error details.',
  },
] as const;

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export function ApiLabPanel() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LabResult | null>(null);
  const [activeId, setActiveId] = useState<string>('list');

  const runRequest = async (example: (typeof EXAMPLES)[number]) => {
    setActiveId(example.id);
    setLoading(true);
    const url = `${API_BASE}${example.path}`;
    const t0 = performance.now();

    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      const clientRttMs = Number((performance.now() - t0).toFixed(1));
      const contentType = res.headers.get('content-type') || '';

      if (!contentType.includes('application/json')) {
        throw new Error('Express API server returned non-JSON (API server may not be running).');
      }

      const data = await res.json();
      const trace = data?.meta?.trace;

      setResult({
        requestPath: example.path,
        status: res.status,
        clientRttMs,
        explanation: example.explanation,
        body: data,
        stages: Array.isArray(trace?.stages) ? trace.stages : [],
        serverTotalMs: trace?.serverTotalMs,
        offline: false,
      });
    } catch (err) {
      const clientRttMs = Number((performance.now() - t0).toFixed(1));
      setResult({
        requestPath: example.path,
        status: 0,
        clientRttMs,
        explanation:
          'Could not reach the local Express API server. Run `npm run dev` (or `npm run start`) to execute live requests. The rest of the portfolio stays fully usable offline.',
        body: {
          offline: true,
          message: err instanceof Error ? err.message : 'Network error',
          hint: 'Expected Express backend at /api/demo/* (proxied to http://localhost:3001 in Vite dev mode).',
        },
        stages: [
          { name: 'Middleware', detail: 'Request did not reach Express server', status: 'error', durationMs: 0 },
          { name: 'Validation', detail: 'Unavailable while offline', status: 'skipped', durationMs: 0 },
          { name: 'Handler', detail: 'Unavailable while offline', status: 'skipped', durationMs: 0 },
          { name: 'Response', detail: 'Browser caught connection failure', status: 'error', durationMs: 0 },
        ],
        offline: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="exhibit-box">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.8rem', flexWrap: 'wrap' }}>
        <div>
          <span className="pill pill-teal">Express API Lab • Synthetic read-only records</span>
          <h3 style={{ margin: '0.5rem 0 0.25rem', fontSize: '1.18rem' }}>Follow a Node.js request</h3>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', maxWidth: '64ch' }}>
            Click an example to send a real HTTP request to the Express backend. Responses show actual HTTP status, client round-trip time, and per-stage server trace timings — never presented as Nimap Infotech production metrics.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
        {EXAMPLES.map((ex) => (
          <button
            key={ex.id}
            type="button"
            disabled={loading}
            className={`btn btn-sm ${activeId === ex.id && result ? 'btn-gold' : 'btn-ghost'}`}
            onClick={() => runRequest(ex)}
          >
            <Play size={13} /> {ex.label}
          </button>
        ))}
      </div>

      {!result && !loading && (
        <div style={{ marginTop: '1rem', padding: '1.1rem', borderRadius: '10px', border: '1px dashed rgba(255,255,255,0.16)', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
          Select any one-click endpoint above to inspect the live Express middleware → validation → handler → response pipeline.
        </div>
      )}

      {loading && (
        <div style={{ marginTop: '1rem', padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', fontSize: '0.86rem', color: 'var(--gold-400)' }}>
          Sending GET request to Express API…
        </div>
      )}

      {result && !loading && (
        <div style={{ marginTop: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
            <span className={`pill ${result.offline ? 'pill-err' : result.status >= 400 ? 'pill-warn' : 'pill-teal'}`}>
              {result.offline ? (
                <>
                  <ServerCrash size={13} /> API Offline
                </>
              ) : result.status >= 400 ? (
                <>
                  <AlertTriangle size={13} /> HTTP {result.status}
                </>
              ) : (
                <>
                  <CheckCircle2 size={13} /> HTTP {result.status}
                </>
              )}
            </span>
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#e2e8f0' }}>
              GET {result.requestPath}
            </code>
            <span className="pill">
              <Clock size={12} /> Client RTT: {result.clientRttMs} ms
            </span>
            {typeof result.serverTotalMs === 'number' && (
              <span className="pill">Server trace: {result.serverTotalMs} ms</span>
            )}
          </div>

          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            {result.explanation}
          </p>

          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {result.offline ? 'Pipeline status (offline fallback)' : 'Actual Express stage trace'}
            </div>
            <div className="pipeline-row">
              {result.stages.map((stage) => (
                <div key={stage.name} className={`pipeline-step ${stage.status}`}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.3rem' }}>
                    <strong style={{ fontSize: '0.82rem' }}>{stage.name}</strong>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {stage.durationMs} ms
                    </span>
                  </div>
                  <p style={{ margin: '0.28rem 0 0', fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.35rem' }}>
              Formatted JSON Response
            </div>
            <pre className="code-block">{JSON.stringify(result.body, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
