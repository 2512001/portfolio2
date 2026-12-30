import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Printer, ArrowLeft } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SiteNav } from '../components/layout/SiteNav';

export function ResumePage() {
  useEffect(() => {
    document.body.classList.remove('world-locked');
  }, []);

  return (
    <div className="page-shell">
      <SiteNav />
      <main className="container">
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <Link to="/recruiter" className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} /> Back to recruiter view
          </Link>
          <button type="button" className="btn btn-gold" onClick={() => window.print()}>
            <Printer size={16} /> Print / Save as PDF
          </button>
        </div>

        <article className="resume-paper">
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '2rem', letterSpacing: '-0.02em' }}>{PORTFOLIO.name}</h1>
              <p style={{ margin: '0.2rem 0 0', fontSize: '1.05rem', fontWeight: 600, color: '#334155' }}>
                {PORTFOLIO.role}
              </p>
              <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: '#475569' }}>{PORTFOLIO.location}</p>
            </div>
            <div style={{ fontSize: '0.86rem', lineHeight: 1.7, color: '#334155', textAlign: 'right' }}>
              <div>
                <a href={`mailto:${PORTFOLIO.contact.email}`}>{PORTFOLIO.contact.email}</a>
              </div>
              <div>
                <a href={PORTFOLIO.contact.phoneHref}>{PORTFOLIO.contact.phoneDisplay}</a>
              </div>
              <div>
                <a href={PORTFOLIO.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  {PORTFOLIO.contact.linkedinLabel}
                </a>
              </div>
            </div>
          </header>

          <section className="resume-section">
            <h2 style={{ margin: '0 0 0.45rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#0f4c81' }}>
              Summary
            </h2>
            <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.6, color: '#1e293b' }}>
              {PORTFOLIO.heroIntro} {PORTFOLIO.seeking}
            </p>
          </section>

          <section className="resume-section">
            <h2 style={{ margin: '0 0 0.6rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#0f4c81' }}>
              Experience
            </h2>
            {PORTFOLIO.experience.map((exp) => (
              <div key={exp.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <strong style={{ fontSize: '1rem' }}>
                    {exp.role} — {exp.company} ({exp.location})
                  </strong>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#475569' }}>{exp.period}</span>
                </div>
                <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.2rem', fontSize: '0.9rem', lineHeight: 1.55, color: '#1e293b' }}>
                  {exp.bullets.map((b) => (
                    <li key={b} style={{ marginBottom: '0.2rem' }}>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-section">
            <h2 style={{ margin: '0 0 0.6rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#0f4c81' }}>
              Projects
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {PORTFOLIO.projects.map((p) => (
                <div key={p.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <strong style={{ fontSize: '0.96rem' }}>
                      {p.number}. {p.title}
                    </strong>
                    <span style={{ fontSize: '0.84rem', color: '#475569', fontWeight: 600 }}>{p.subtitle}</span>
                  </div>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: '#334155', lineHeight: 1.5 }}>{p.summary}</p>
                  <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.2rem', fontSize: '0.86rem', lineHeight: 1.48, color: '#1e293b' }}>
                    {p.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h2 style={{ margin: '0 0 0.55rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#0f4c81' }}>
              Technical Skills
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.32rem', fontSize: '0.88rem', color: '#1e293b', lineHeight: 1.5 }}>
              {PORTFOLIO.skillGroups.map((g) => (
                <div key={g.id}>
                  <strong>{g.label}:</strong> {g.skills.map((s) => s.name).join(', ')}
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section" style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: '1.5rem' }}>
            <div>
              <h2 style={{ margin: '0 0 0.5rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#0f4c81' }}>
                Education
              </h2>
              {PORTFOLIO.education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: '0.55rem', fontSize: '0.88rem', lineHeight: 1.45 }}>
                  <strong>{edu.degree}</strong>
                  <div style={{ color: '#334155' }}>
                    {edu.institution} · {edu.period}
                    {edu.note ? ` · ${edu.note}` : ''}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h2 style={{ margin: '0 0 0.5rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#0f4c81' }}>
                Certifications
              </h2>
              {PORTFOLIO.certifications.map((cert) => (
                <div key={cert.id} style={{ marginBottom: '0.55rem', fontSize: '0.88rem', lineHeight: 1.45 }}>
                  <strong>{cert.title}</strong>
                  <div style={{ color: '#334155' }}>{cert.issuer}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h2 style={{ margin: '0 0 0.35rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#0f4c81' }}>
              Interests
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#334155' }}>
              {PORTFOLIO.interests.join(', ')}.
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
