import { useEffect, useState } from 'react';
import { ShieldAlert, ShieldCheck, FileText, Hash, Info } from 'lucide-react';

interface EvidenceSample {
  id: 'original' | 'edited';
  label: string;
  fileName: string;
  capturedNote: string;
  recordPayload: string;
  simulatedCid: string;
  simulatedBlock: string;
}

const REFERENCE_SAMPLE: EvidenceSample = {
  id: 'original',
  label: 'Original Evidence Sample',
  fileName: 'case-042-camera-frame-log.json',
  capturedNote: 'Unmodified synthetic evidence manifest recorded at intake.',
  recordPayload: JSON.stringify(
    {
      caseId: 'DEMO-CASE-042',
      artifact: 'street-camera-frame-018',
      recordedNote: 'Vehicle entered north gate at 18:14 UTC.',
      operator: 'Synthetic Lab Intake',
    },
    null,
    2,
  ),
  simulatedCid: 'bafybeidemo7x9k2moriginal5f3q8r2n4p6v7w8z1a2b3c4d',
  simulatedBlock: 'Block #10482 (Simulated ledger anchor)',
};

const EDITED_SAMPLE: EvidenceSample = {
  id: 'edited',
  label: 'Edited / Tampered Sample',
  fileName: 'case-042-camera-frame-log.json',
  capturedNote: 'A single word in the timestamp field was altered after storage.',
  recordPayload: JSON.stringify(
    {
      caseId: 'DEMO-CASE-042',
      artifact: 'street-camera-frame-018',
      recordedNote: 'Vehicle entered north gate at 19:42 UTC.',
      operator: 'Synthetic Lab Intake',
    },
    null,
    2,
  ),
  simulatedCid: 'bafybeidemo4p8t1zedited9j6c2m5v7x3q1r8k4n2b6h9w',
  simulatedBlock: 'Mismatch vs anchored hash on Block #10482',
};

async function computeSha256Hex(text: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic display hash if subtle crypto unavailable
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0').repeat(8);
}

export function EvidenceIntegrityExhibit() {
  const [selected, setSelected] = useState<'original' | 'edited'>('original');
  const [referenceHash, setReferenceHash] = useState('computing…');
  const [currentHash, setCurrentHash] = useState('computing…');

  const activeSample = selected === 'original' ? REFERENCE_SAMPLE : EDITED_SAMPLE;

  useEffect(() => {
    let mounted = true;
    computeSha256Hex(REFERENCE_SAMPLE.recordPayload).then((hex) => {
      if (mounted) setReferenceHash(hex);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    computeSha256Hex(activeSample.recordPayload).then((hex) => {
      if (mounted) setCurrentHash(hex);
    });
    return () => {
      mounted = false;
    };
  }, [activeSample.recordPayload]);

  const matches = referenceHash === currentHash && referenceHash !== 'computing…';

  return (
    <div className="exhibit-box">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div>
          <span className="pill pill-warn">Simulation • No wallet or upload required</span>
          <h3 style={{ margin: '0.55rem 0 0.25rem', fontSize: '1.15rem' }}>Has this file changed?</h3>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Switch between the fictional original evidence record and an edited copy to compare SHA-256 integrity checks.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${selected === 'original' ? 'btn-gold' : 'btn-ghost'}`}
            onClick={() => setSelected('original')}
          >
            Original sample
          </button>
          <button
            type="button"
            className={`btn btn-sm ${selected === 'edited' ? 'btn-gold' : 'btn-ghost'}`}
            onClick={() => setSelected('edited')}
          >
            Edited sample
          </button>
        </div>
      </div>

      <div className="grid-2" style={{ marginTop: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
            <FileText size={14} /> {activeSample.fileName}
          </div>
          <pre className="code-block">{activeSample.recordPayload}</pre>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.5rem 0 0' }}>{activeSample.capturedNote}</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div
            style={{
              padding: '0.85rem 1rem',
              borderRadius: '10px',
              border: `1px solid ${matches ? 'rgba(52, 211, 153, 0.45)' : 'rgba(251, 113, 133, 0.5)'}`,
              background: matches ? 'rgba(52, 211, 153, 0.1)' : 'rgba(251, 113, 133, 0.1)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.65rem',
            }}
          >
            {matches ? <ShieldCheck size={20} color="#34d399" /> : <ShieldAlert size={20} color="#fb7185" />}
            <div>
              <strong style={{ color: matches ? '#6ee7b7' : '#fda4af', display: 'block', fontSize: '0.92rem' }}>
                {matches ? 'Integrity match — bytes match the anchored record' : 'Tampering detected — hash mismatch'}
              </strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {matches
                  ? 'The SHA-256 digest computed in your browser equals the stored reference digest.'
                  : 'Changing 18:14 to 19:42 produced a completely different SHA-256 digest.'}
              </span>
            </div>
          </div>

          <div className="code-block" style={{ fontSize: '0.68rem', letterSpacing: '-0.01em' }}>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Hash size={12} /> Reference anchored hash (SHA-256)
            </div>
            <div style={{ color: '#93c5fd', marginBottom: '0.6rem', wordBreak: 'break-all' }}>{referenceHash}</div>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Selected sample hash (SHA-256)</div>
            <div style={{ color: matches ? '#6ee7b7' : '#fda4af', marginBottom: '0.6rem', wordBreak: 'break-all' }}>{currentHash}</div>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.15rem' }}>Simulated IPFS CID &amp; ledger state</div>
            <div style={{ color: '#fde68a' }}>{activeSample.simulatedCid}</div>
            <div style={{ color: 'var(--text-secondary)' }}>{activeSample.simulatedBlock}</div>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: '0.95rem',
          padding: '0.75rem 0.95rem',
          borderRadius: '10px',
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          gap: '0.6rem',
          fontSize: '0.82rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.5,
        }}
      >
        <Info size={16} style={{ flexShrink: 0, marginTop: '0.15rem', color: 'var(--gold-400)' }} />
        <div>
          <strong>Important limitation:</strong> A matching file hash and blockchain record only indicate that the stored file bytes have not changed since they were recorded — they cannot establish whether the depicted real-world event itself is genuine. AI-based content verification is still <strong>in development</strong> and kept separate from these integrity checks.
        </div>
      </div>
    </div>
  );
}
