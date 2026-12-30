import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SiteNav } from '../components/layout/SiteNav';
import { EvidenceIntegrityExhibit } from '../components/exhibits/EvidenceIntegrityExhibit';
import { MessagingExhibit } from '../components/exhibits/MessagingExhibit';
import { ChatbotExhibit } from '../components/exhibits/ChatbotExhibit';

export function ProjectPage() {
  const { slug } = useParams();

  useEffect(() => {
    document.body.classList.remove('world-locked');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  const idx = PORTFOLIO.projects.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? PORTFOLIO.projects[idx] : null;

  if (!project) {
    return (
      <div className="page-shell">
        <SiteNav />
        <main className="container">
          <div className="card">
            <h1>Project not found</h1>
            <p style={{ color: 'var(--text-secondary)' }}>We couldn’t find a project matching “{slug}”.</p>
            <Link to="/recruiter#projects" className="btn btn-gold">
              View all projects
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const prevProject = PORTFOLIO.projects[(idx - 1 + PORTFOLIO.projects.length) % PORTFOLIO.projects.length];
  const nextProject = PORTFOLIO.projects[(idx + 1) % PORTFOLIO.projects.length];

  return (
    <div className="page-shell">
      <SiteNav />
      <main className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <Link to="/recruiter#projects" className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} /> Back to projects
          </Link>
          <Link to="/" className="btn btn-outline btn-sm">
            <Compass size={14} /> Explore 3D village
          </Link>
        </div>

        <article className="card card-gold" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
            <span className="pill pill-gold">Project {project.number}</span>
            <span className="pill pill-teal">{project.subtitle}</span>
          </div>

          <h1 style={{ margin: '0.75rem 0 0.65rem', fontSize: 'clamp(1.7rem, 3.2vw, 2.5rem)', letterSpacing: '-0.025em' }}>
            {project.title}
          </h1>
          <p style={{ margin: 0, fontSize: '1.02rem', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '72ch' }}>
            {project.summary}
          </p>

          <div className="tech-tags" style={{ marginTop: '1.1rem' }}>
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>

          <section style={{ marginTop: '1.6rem' }}>
            <h2 style={{ fontSize: '1.1rem', margin: '0 0 0.5rem' }}>Implementation details</h2>
            <ul className="clean-list">
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <p style={{ margin: '0.9rem 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Repository, screenshot, and live deployment links will be displayed here once public URLs are supplied.
            </p>
          </section>

          <section style={{ marginTop: '1.8rem' }}>
            <h2 style={{ fontSize: '1.1rem', margin: '0 0 0.7rem' }}>Interactive exhibit</h2>
            {project.exhibitType === 'evidence' && <EvidenceIntegrityExhibit />}
            {project.exhibitType === 'messaging' && <MessagingExhibit />}
            {project.exhibitType === 'chatbot' && <ChatbotExhibit />}
          </section>
        </article>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
          <Link to={prevProject.route} className="btn btn-ghost">
            <ArrowLeft size={15} /> {prevProject.number} · {prevProject.title}
          </Link>
          <Link to={nextProject.route} className="btn btn-gold">
            {nextProject.number} · {nextProject.title} <ArrowRight size={15} />
          </Link>
        </div>
      </main>
    </div>
  );
}
