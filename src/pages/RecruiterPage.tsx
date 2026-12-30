import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Briefcase, Code2, Compass, FileText, MapPin, Server, Sparkles } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SiteNav } from '../components/layout/SiteNav';
import { ContactActions } from '../components/common/ContactActions';
import { SkillsCraftingBook } from '../components/exhibits/SkillsCraftingBook';

export function RecruiterPage() {
  const { hash } = useLocation();

  useEffect(() => {
    document.body.classList.remove('world-locked');
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  return (
    <div className="page-shell">
      <SiteNav />

      <main className="container">
        {/* Summary Hero */}
        <section className="card card-gold" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ maxWidth: '64ch' }}>
              <span className="pill pill-gold">Recruiter View • Fast, Zero-3D Page</span>
              <h1 style={{ margin: '0.75rem 0 0', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.03em' }}>
                {PORTFOLIO.name}
              </h1>
              <p style={{ margin: '0.35rem 0 0', fontSize: '1.15rem', fontWeight: 600, color: 'var(--gold-400)' }}>
                {PORTFOLIO.role}
              </p>
              <p style={{ margin: '0.9rem 0 0', lineHeight: 1.65, color: 'var(--text-secondary)', fontSize: '0.98rem' }}>
                {PORTFOLIO.heroIntro}
              </p>
              <div style={{ marginTop: '0.95rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={15} color="var(--gold-400)" /> {PORTFOLIO.location}
                </span>
                <span>•</span>
                <span>{PORTFOLIO.seeking}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: '210px' }}>
              <Link to="/resume" className="btn btn-gold">
                <FileText size={16} /> View / Print Résumé
              </Link>
              <Link to="/lab" className="btn btn-teal">
                <Server size={16} /> Open Node.js API Lab
              </Link>
              <Link to="/" className="btn btn-outline">
                <Compass size={16} /> Enter 3D Village
              </Link>
            </div>
          </div>

          <div style={{ marginTop: '1.4rem', paddingTop: '1.2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <ContactActions compact />
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section-block">
          <div className="section-heading">
            <div>
              <span className="pill">
                <Briefcase size={13} /> Engineering Guild
              </span>
              <h2>Experience</h2>
            </div>
          </div>

          {PORTFOLIO.experience.map((exp) => (
            <article key={exp.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.28rem' }}>{exp.role}</h3>
                  <p style={{ margin: '0.28rem 0 0', color: 'var(--gold-400)', fontWeight: 600 }}>
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <span className="pill pill-gold">{exp.period}</span>
              </div>

              <ul className="clean-list">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginTop: '1.1rem' }}>
                {exp.linkedSkills.map((item) => (
                  <Link key={item.label} to={item.href} className="btn btn-teal btn-sm">
                    {item.label} → {item.targetLabel}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </section>

        {/* Projects */}
        <section id="projects" className="section-block">
          <div className="section-heading">
            <div>
              <span className="pill">
                <Sparkles size={13} /> Castle Exhibition
              </span>
              <h2>Projects</h2>
            </div>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Personal &amp; academic projects kept separate from company work.
            </span>
          </div>

          <div className="grid-3">
            {PORTFOLIO.projects.map((project) => (
              <article key={project.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="pill pill-gold">{project.number}</span>
                  <span className="pill">{project.subtitle}</span>
                </div>
                <h3 style={{ margin: '0.75rem 0 0.45rem', fontSize: '1.16rem', lineHeight: 1.3 }}>{project.title}</h3>
                <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {project.summary}
                </p>
                <div className="tech-tags">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 'auto', paddingTop: '1.2rem' }}>
                  <Link to={project.route} className="btn btn-gold btn-sm" style={{ width: '100%' }}>
                    Open project &amp; interactive exhibit <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section-block">
          <div className="section-heading">
            <div>
              <span className="pill">
                <Code2 size={13} /> Blacksmith Workshop
              </span>
              <h2>Technical Skills</h2>
            </div>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Backed by résumé evidence — no arbitrary percentage bars.
            </span>
          </div>

          <div className="card">
            <SkillsCraftingBook />
          </div>
        </section>

        {/* Education & Certifications */}
        <div className="grid-2 section-block">
          <section id="education">
            <div className="section-heading">
              <div>
                <span className="pill">
                  <BookOpen size={13} /> Grand Library
                </span>
                <h2>Education</h2>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
              {PORTFOLIO.education.map((edu) => (
                <article key={edu.id} className="card">
                  <span className="pill pill-gold">{edu.period}</span>
                  <h3 style={{ margin: '0.65rem 0 0.25rem', fontSize: '1.08rem' }}>{edu.degree}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{edu.institution}</p>
                  {edu.note && (
                    <p style={{ margin: '0.3rem 0 0', color: 'var(--text-muted)', fontSize: '0.83rem' }}>{edu.note}</p>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section id="certifications">
            <div className="section-heading">
              <div>
                <span className="pill">
                  <Award size={13} /> Exhibition Gallery
                </span>
                <h2>Certifications</h2>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
              {PORTFOLIO.certifications.map((cert) => (
                <article key={cert.id} className="card">
                  <span className="pill pill-teal">Issued by {cert.issuer}</span>
                  <h3 style={{ margin: '0.65rem 0 0.25rem', fontSize: '1.08rem' }}>{cert.title}</h3>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                    Certificate previews, dates, and credential IDs will be added when supplied.
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* About & Contact */}
        <section id="contact" className="section-block">
          <div className="card card-gold">
            <span className="pill pill-gold">Lakeside House • About &amp; Contact</span>
            <h2 style={{ margin: '0.6rem 0 0.5rem' }}>Let’s build something reliable together</h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', maxWidth: '68ch', lineHeight: 1.65 }}>
              Based in {PORTFOLIO.location}. {PORTFOLIO.seeking} Outside coding, I enjoy cricket, kabaddi, and exploring new technologies.
            </p>
            <div style={{ marginTop: '1.25rem' }}>
              <ContactActions />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
