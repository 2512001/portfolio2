import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { SiteNav } from '../components/layout/SiteNav';
import { ApiLabPanel } from '../components/exhibits/ApiLabPanel';

export function LabPage() {
  useEffect(() => {
    document.body.classList.remove('world-locked');
  }, []);

  return (
    <div className="page-shell">
      <SiteNav />
      <main className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <Link to="/recruiter#experience" className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} /> Back to recruiter view
          </Link>
          <Link to="/" className="btn btn-outline btn-sm">
            <Compass size={14} /> Visit inside Engineering Guild
          </Link>
        </div>

        <section className="card card-gold" style={{ padding: '1.8rem' }}>
          <span className="pill pill-gold">Signature Interaction • Direct Route /lab</span>
          <h1 style={{ margin: '0.65rem 0 0.45rem', fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}>
            Node.js &amp; Express API Lab
          </h1>
          <p style={{ margin: '0 0 1.35rem', color: 'var(--text-secondary)', maxWidth: '68ch', lineHeight: 1.62 }}>
            Explore how an Express.js route processes requests through middleware, parameter validation, handler logic, and JSON serialization. This lab runs on synthetic read-only data and gracefully handles offline states.
          </p>
          <ApiLabPanel />
        </section>

        <section className="card" style={{ marginTop: '1.35rem' }}>
          <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>How this maps to the Engineering Guild</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Inside the 3D village, walk across the timber bridge, open the double doors of the Engineering Guild (press <kbd>E</kbd>), and interact with the glowing terminal desk to launch this same API Lab without leaving the world.
          </p>
        </section>
      </main>
    </div>
  );
}
