import { useState, type FormEvent } from 'react';
import { Send, Radio, Layers } from 'lucide-react';

interface DemoMessage {
  id: number;
  sender: 'Aarav (Client A)' | 'Maya (Client B)';
  text: string;
  time: string;
}

const INITIAL_MESSAGES: DemoMessage[] = [
  {
    id: 1,
    sender: 'Maya (Client B)',
    text: 'Hey! Did the paginated feed endpoint finish loading page 2?',
    time: '10:12',
  },
  {
    id: 2,
    sender: 'Aarav (Client A)',
    text: 'Yep — REST pagination loads older posts on scroll, and Socket.IO delivers messages here immediately.',
    time: '10:13',
  },
];

export function MessagingExhibit() {
  const [messages, setMessages] = useState<DemoMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState('');
  const [sender, setSender] = useState<'Aarav (Client A)' | 'Maya (Client B)'>('Aarav (Client A)');
  const [events, setEvents] = useState<string[]>([
    'socket.on("connection") → Clients A & B connected (simulated)',
    'REST GET /api/posts?page=1&limit=10 → feed slice loaded',
  ]);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const time = now.toTimeString().slice(0, 5);
    const nextMsg: DemoMessage = {
      id: Date.now(),
      sender,
      text,
      time,
    };
    setMessages((prev) => [...prev, nextMsg]);
    setEvents((prev) => [
      `emit("chat:message") from ${sender} → broadcast to peer pane (${time})`,
      ...prev.slice(0, 3),
    ]);
    setDraft('');
  };

  return (
    <div className="exhibit-box">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
        <div>
          <span className="pill pill-teal">Simulation • Synthetic two-pane conversation</span>
          <h3 style={{ margin: '0.5rem 0 0.2rem', fontSize: '1.12rem' }}>Live Messaging &amp; Pagination Explainer</h3>
        </div>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button
            type="button"
            className={`btn btn-sm ${sender === 'Aarav (Client A)' ? 'btn-gold' : 'btn-ghost'}`}
            onClick={() => setSender('Aarav (Client A)')}
          >
            Send as Client A
          </button>
          <button
            type="button"
            className={`btn btn-sm ${sender === 'Maya (Client B)' ? 'btn-gold' : 'btn-ghost'}`}
            onClick={() => setSender('Maya (Client B)')}
          >
            Send as Client B
          </button>
        </div>
      </div>

      <div className="grid-2">
        <div className="chat-pane">
          <div className="chat-pane-header">
            <span>Client A • Aarav</span>
            <span style={{ color: 'var(--ok)', fontSize: '0.72rem' }}>● Connected</span>
          </div>
          <div className="chat-messages">
            {messages.map((m) => (
              <div key={m.id} className={`chat-bubble ${m.sender.startsWith('Aarav') ? 'self' : 'peer'}`}>
                <div>{m.text}</div>
                <div style={{ fontSize: '0.68rem', opacity: 0.68, marginTop: '0.2rem', textAlign: 'right' }}>{m.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="chat-pane">
          <div className="chat-pane-header">
            <span>Client B • Maya</span>
            <span style={{ color: 'var(--ok)', fontSize: '0.72rem' }}>● Connected</span>
          </div>
          <div className="chat-messages">
            {messages.map((m) => (
              <div key={m.id} className={`chat-bubble ${m.sender.startsWith('Maya') ? 'self' : 'peer'}`}>
                <div>{m.text}</div>
                <div style={{ fontSize: '0.68rem', opacity: 0.68, marginTop: '0.2rem', textAlign: 'right' }}>{m.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.6rem', marginTop: '0.85rem' }}>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`Type a sample message as ${sender}…`}
          aria-label="Sample message text"
          style={{
            flex: 1,
            padding: '0.72rem 0.95rem',
            borderRadius: '9px',
            border: '1px solid rgba(255,255,255,0.16)',
            background: '#070c12',
            color: '#fff',
            fontFamily: 'inherit',
            fontSize: '0.88rem',
          }}
        />
        <button type="submit" className="btn btn-gold btn-sm">
          <Send size={15} /> Send
        </button>
      </form>

      <div className="grid-2" style={{ marginTop: '0.95rem' }}>
        <div style={{ padding: '0.75rem 0.9rem', borderRadius: '10px', background: 'rgba(45, 212, 191, 0.06)', border: '1px solid rgba(45, 212, 191, 0.22)', fontSize: '0.82rem', lineHeight: 1.55 }}>
          <strong style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--teal-300)', marginBottom: '0.25rem' }}>
            <Radio size={15} /> What Socket.IO handles
          </strong>
          Maintains an open, bidirectional connection so new chat messages push to the recipient immediately without polling the server over and over.
        </div>
        <div style={{ padding: '0.75rem 0.9rem', borderRadius: '10px', background: 'rgba(242, 185, 73, 0.06)', border: '1px solid rgba(242, 185, 73, 0.24)', fontSize: '0.82rem', lineHeight: 1.55 }}>
          <strong style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold-400)', marginBottom: '0.25rem' }}>
            <Layers size={15} /> What Pagination handles
          </strong>
          Fetches historical feed posts incrementally in bounded pages as a visitor scrolls, keeping initial payloads smaller and reducing database load.
        </div>
      </div>

      <div style={{ marginTop: '0.8rem' }}>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.35rem', fontFamily: 'var(--font-mono)' }}>
          Simulated event stream
        </div>
        <pre className="code-block" style={{ fontSize: '0.73rem', padding: '0.65rem 0.85rem' }}>
          {events.join('\n')}
        </pre>
      </div>
    </div>
  );
}
