import { useState } from 'react';
import { Mail, Phone, Copy, Check, ExternalLink } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';

export function ContactActions({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PORTFOLIO.contact.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: compact ? '0.45rem' : '0.65rem', alignItems: 'center' }}>
      <a href={`mailto:${PORTFOLIO.contact.email}`} className={`btn ${compact ? 'btn-sm' : ''} btn-gold`}>
        <Mail size={15} /> {PORTFOLIO.contact.email}
      </a>
      <button type="button" onClick={handleCopyEmail} className={`btn ${compact ? 'btn-sm' : ''} btn-ghost`}>
        {copied ? <Check size={15} color="#34d399" /> : <Copy size={15} />}
        {copied ? 'Email copied!' : 'Copy email'}
      </button>
      <a href={PORTFOLIO.contact.phoneHref} className={`btn ${compact ? 'btn-sm' : ''} btn-outline`}>
        <Phone size={15} /> {PORTFOLIO.contact.phoneDisplay}
      </a>
      <a
        href={PORTFOLIO.contact.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn ${compact ? 'btn-sm' : ''} btn-teal`}
      >
        LinkedIn <ExternalLink size={14} />
      </a>
    </div>
  );
}
