import { Lock, ArrowRight } from 'lucide-react';

const EXAMPLE_CONVERSATION = [
  {
    role: 'User',
    text: 'What is the difference between JWT authentication and session cookies?',
  },
  {
    role: 'Assistant (Example output)',
    text: 'JWTs encode signed claims sent with each request (commonly in an Authorization header or HTTP-only cookie), making horizontal scaling stateless. Traditional sessions store state on the server and give the client an opaque session ID cookie, making instant server-side revocation straightforward.',
  },
  {
    role: 'User',
    text: 'When would you pair Redis with JWT?',
  },
  {
    role: 'Assistant (Example output)',
    text: 'Redis can cache frequently requested data tied to authenticated routes and store short-lived deny-lists or refresh metadata when you need immediate token revocation.',
  },
];

const REQUEST_TIMELINE = [
  {
    step: '1',
    title: 'React Client UI',
    detail: 'Captures prompt, appends user turn to local conversation state, and toggles loading state.',
  },
  {
    step: '2',
    title: 'Server-Side Proxy (Recommended)',
    detail: 'Receives prompt, applies rate limits/validation, and reads GEMINI_API_KEY from server env — never browser code.',
  },
  {
    step: '3',
    title: 'Google Gemini API',
    detail: 'Processes conversation context and returns the generated assistant reply.',
  },
  {
    step: '4',
    title: 'State & Render',
    detail: 'Client appends the response to message history and displays it dynamically with error handling.',
  },
];

export function ChatbotExhibit() {
  return (
    <div className="exhibit-box">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
        <div>
          <span className="pill pill-warn">Labeled example conversation • Static demonstration</span>
          <h3 style={{ margin: '0.5rem 0 0.2rem', fontSize: '1.12rem' }}>Conversation &amp; Request Timeline</h3>
        </div>
        <span className="pill">
          <Lock size={12} /> API key kept server-side only
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', padding: '0.9rem', borderRadius: '12px', background: '#080e16', border: '1px solid rgba(255,255,255,0.1)' }}>
        {EXAMPLE_CONVERSATION.map((item, idx) => (
          <div
            key={idx}
            style={{
              alignSelf: item.role === 'User' ? 'flex-end' : 'flex-start',
              maxWidth: '88%',
              padding: '0.62rem 0.85rem',
              borderRadius: '10px',
              background:
                item.role === 'User'
                  ? 'rgba(232, 176, 68, 0.16)'
                  : 'rgba(45, 212, 191, 0.09)',
              border: `1px solid ${item.role === 'User' ? 'rgba(242, 185, 73, 0.34)' : 'rgba(45, 212, 191, 0.26)'}`,
              fontSize: '0.84rem',
              lineHeight: 1.5,
            }}
          >
            <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
              {item.role}
            </div>
            <div>{item.text}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '1rem' }}>
        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.55rem' }}>
          Step-by-step request timeline
        </div>
        <div className="pipeline-row">
          {REQUEST_TIMELINE.map((t, i) => (
            <div key={t.step} className="pipeline-step ok">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                <span className="pill pill-gold" style={{ padding: '0.12rem 0.45rem', fontSize: '0.68rem' }}>
                  Step {t.step}
                </span>
                {i < REQUEST_TIMELINE.length - 1 && <ArrowRight size={13} color="var(--text-muted)" />}
              </div>
              <strong style={{ fontSize: '0.82rem', display: 'block' }}>{t.title}</strong>
              <p style={{ margin: '0.28rem 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>{t.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <p style={{ margin: '0.85rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
        Note: Live Gemini API integration is optional and intentionally kept off the public client bundle so no API key is ever exposed in browser code.
      </p>
    </div>
  );
}
