import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  ArrowRight,
  Server,
  Award,
  BookOpen,
  Code2,
  Briefcase,
  Home,
  DoorOpen,
  User,
  FileText,
  Printer,
  Navigation,
} from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import { DESTINATION_BY_ID, GUILD_STATIONS } from '../../data/destinations';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { ContactActions } from '../common/ContactActions';
import { EvidenceIntegrityExhibit } from '../exhibits/EvidenceIntegrityExhibit';
import { MessagingExhibit } from '../exhibits/MessagingExhibit';
import { ChatbotExhibit } from '../exhibits/ChatbotExhibit';
import { ApiLabPanel } from '../exhibits/ApiLabPanel';
import { SkillsCraftingBook } from '../exhibits/SkillsCraftingBook';

export function LandmarkModal() {
  const activePanel = usePortfolioStore((s) => s.activePanel);
  const activeDestinationId = usePortfolioStore((s) => s.activeDestinationId);
  const openPanel = usePortfolioStore((s) => s.openPanel);
  const openDestination = usePortfolioStore((s) => s.openDestination);
  const teleportTo = usePortfolioStore((s) => s.teleportTo);
  const activeProjectId = usePortfolioStore((s) => s.activeProjectId);
  const setActiveProjectId = usePortfolioStore((s) => s.setActiveProjectId);
  const activeGuildStationId = usePortfolioStore((s) => s.activeGuildStationId);
  const setActiveGuildStationId = usePortfolioStore((s) => s.setActiveGuildStationId);
  const activeEduId = usePortfolioStore((s) => s.activeEduId);
  const setActiveEduId = usePortfolioStore((s) => s.setActiveEduId);
  const activeCertId = usePortfolioStore((s) => s.activeCertId);
  const setActiveCertId = usePortfolioStore((s) => s.setActiveCertId);
  const preSelectedRecipeId = usePortfolioStore((s) => s.preSelectedRecipeId);
  const guildDoorOpen = usePortfolioStore((s) => s.guildDoorOpen);
  const toggleGuildDoor = usePortfolioStore((s) => s.toggleGuildDoor);

  const headingRef = useRef<HTMLHeadingElement>(null);

  // Move keyboard focus directly to the panel heading when opened
  useEffect(() => {
    if (activePanel) {
      requestAnimationFrame(() => headingRef.current?.focus());
    }
  }, [activePanel]);

  if (!activePanel) return null;

  const activeProject =
    PORTFOLIO.projects.find((p) => p.id === activeProjectId) ?? PORTFOLIO.projects[0];
  const activeStation = activeGuildStationId
    ? GUILD_STATIONS.find((s) => s.id === activeGuildStationId)
    : null;
  const activeDest = activeDestinationId ? DESTINATION_BY_ID[activeDestinationId] : null;

  const metaByPanel = {
    about: { icon: <User size={14} />, tag: 'Bridge Guide · Key 1', title: 'About Deepak Goswami' },
    guild: { icon: <Briefcase size={14} />, tag: 'Engineering Guild · Key 4', title: 'Experience & Internship' },
    lab: { icon: <Server size={14} />, tag: 'Guild Server Console · Key 7', title: 'Node.js API Lab' },
    castle: { icon: <Code2 size={14} />, tag: 'Castle Exhibition · Key 3', title: 'Projects & Interactive Exhibits' },
    workshop: { icon: <Code2 size={14} />, tag: 'Blacksmith Workshop · Key 2', title: 'Skills & Recipe Book' },
    library: { icon: <BookOpen size={14} />, tag: 'Grand Library · Key 5', title: 'Education' },
    gallery: { icon: <Award size={14} />, tag: 'Exhibition Gallery · Key 6', title: 'Certifications' },
    lakeside: { icon: <Home size={14} />, tag: 'Lakeside Mailbox · Key 8', title: 'About & Contact' },
    resume: { icon: <FileText size={14} />, tag: 'Plaza Lectern · Key 9', title: 'Résumé' },
  }[activePanel];

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={metaByPanel.title}
      onClick={() => openPanel(null)}
    >
      <div className="panel-modal" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <div>
            <span className="pill pill-gold">
              {metaByPanel.icon} {metaByPanel.tag}
            </span>
            <h2 ref={headingRef} tabIndex={-1} style={{ outline: 'none' }}>
              {metaByPanel.title}
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            {activeDest && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  teleportTo(activeDest.arrivalPos, activeDest.cameraTarget);
                  openPanel(null);
                }}
              >
                <Navigation size={13} /> Visit location
              </button>
            )}
            <button
              type="button"
              className="close-icon-btn"
              aria-label="Close panel"
              onClick={() => openPanel(null)}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* 1 · About Me (Deepak Guide) */}
        {activePanel === 'about' && (
          <div className="exhibit-box">
            <p style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: 'var(--gold-400)' }}>
              {PORTFOLIO.role}
            </p>
            <p style={{ margin: '0.6rem 0 0', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {PORTFOLIO.heroIntro}
            </p>
            <p style={{ margin: '0.75rem 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: '#fff' }}>Location:</strong> {PORTFOLIO.location} ·{' '}
              <strong style={{ color: '#fff' }}>Interests:</strong> {PORTFOLIO.interests.join(', ')}.
            </p>
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              {PORTFOLIO.seeking}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginTop: '1.2rem' }}>
              <button
                type="button"
                className="btn btn-gold btn-sm"
                onClick={() => openDestination('skills', { recipeId: 'realtime-chat' })}
              >
                Craft a real-time chat app
              </button>
              <button type="button" className="btn btn-teal btn-sm" onClick={() => openDestination('experience')}>
                My internship at Nimap
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => openDestination('projects')}>
                View projects
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => openDestination('contact')}>
                Contact details
              </button>
            </div>
          </div>
        )}

        {/* 4 · Experience Guild + 5 Connected Engineering Stations */}
        {activePanel === 'guild' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
            <div className="exhibit-box" style={{ padding: '0.95rem' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.55rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Guild Workstations (Public overview — separate from employer systems)
              </div>
              <div className="tab-strip" style={{ marginBottom: activeStation ? '0.75rem' : 0 }}>
                {GUILD_STATIONS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className={`tab-btn ${activeStation?.id === st.id ? 'active' : ''}`}
                    style={{ fontSize: '0.76rem', padding: '0.35rem 0.65rem' }}
                    onClick={() => setActiveGuildStationId(activeStation?.id === st.id ? null : st.id)}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
              {activeStation && (
                <div style={{ padding: '0.75rem 0.9rem', borderRadius: '9px', background: 'rgba(45,212,191,0.08)', border: '1px solid rgba(45,212,191,0.28)', fontSize: '0.86rem' }}>
                  <strong style={{ color: 'var(--teal-300)' }}>{activeStation.tech}</strong>
                  <p style={{ margin: '0.25rem 0 0', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{activeStation.detail}</p>
                  {activeStation.link && 'action' in activeStation.link && (
                    <button
                      type="button"
                      className="btn btn-teal btn-sm"
                      style={{ marginTop: '0.55rem' }}
                      onClick={() => openDestination('lab')}
                    >
                      {activeStation.link.label} →
                    </button>
                  )}
                  {activeStation.link && 'href' in activeStation.link && (
                    <Link
                      to={activeStation.link.href}
                      className="btn btn-teal btn-sm"
                      style={{ marginTop: '0.55rem' }}
                    >
                      {activeStation.link.label} →
                    </Link>
                  )}
                </div>
              )}
            </div>

            {PORTFOLIO.experience.map((exp) => (
              <div key={exp.id} className="exhibit-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{exp.role}</h3>
                    <p style={{ margin: '0.2rem 0 0', color: 'var(--gold-400)', fontWeight: 600 }}>
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="pill pill-gold">{exp.period}</span>
                </div>
                <ul className="clean-list">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginTop: '1.1rem' }}>
                  <button type="button" className="btn btn-gold btn-sm" onClick={() => openDestination('lab')}>
                    <Server size={14} /> Open Node.js API Lab
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={toggleGuildDoor}>
                    <DoorOpen size={14} /> {guildDoorOpen ? 'Close Guild Doors' : 'Open Guild Doors'}
                  </button>
                  <Link to="/projects/social-media" className="btn btn-teal btn-sm">
                    Socket.IO → Social Media Project
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 7 · API Lab */}
        {activePanel === 'lab' && (
          <div>
            <ApiLabPanel />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', flexWrap: 'wrap', gap: '0.6rem' }}>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => openDestination('experience')}>
                ← View full experience
              </button>
              <Link to="/lab" className="btn btn-teal btn-sm">
                Open standalone /lab route <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        )}

        {/* 3 · Castle Projects Exhibition (3 Labeled Chests!) */}
        {activePanel === 'castle' && (
          <div>
            <div className="tab-strip" role="tablist" aria-label="Project chests">
              {PORTFOLIO.projects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={p.id === activeProject.id}
                  className={`tab-btn ${p.id === activeProject.id ? 'active' : ''}`}
                  onClick={() => setActiveProjectId(p.id)}
                >
                  Chest {p.number} · {p.title}
                </button>
              ))}
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <span className="pill pill-teal">{activeProject.subtitle}</span>
                <Link to={activeProject.route} className="btn btn-ghost btn-sm">
                  Open dedicated URL <ArrowRight size={13} />
                </Link>
              </div>
              <p style={{ margin: '0.75rem 0 0', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {activeProject.summary}
              </p>
              <ul className="clean-list" style={{ fontSize: '0.88rem' }}>
                {activeProject.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            {activeProject.exhibitType === 'evidence' && <EvidenceIntegrityExhibit />}
            {activeProject.exhibitType === 'messaging' && <MessagingExhibit />}
            {activeProject.exhibitType === 'chatbot' && <ChatbotExhibit />}
          </div>
        )}

        {/* 2 · Blacksmith Workshop: Full Skills + Interactive 5-Recipe Crafting Book */}
        {activePanel === 'workshop' && (
          <SkillsCraftingBook inWorld initialRecipeId={preSelectedRecipeId} />
        )}

        {/* 5 · Grand Library: Two Distinct Degree Books */}
        {activePanel === 'library' && (
          <div>
            <div className="tab-strip" role="tablist" aria-label="Degree books">
              {PORTFOLIO.education.map((edu) => (
                <button
                  key={edu.id}
                  type="button"
                  role="tab"
                  aria-selected={edu.id === activeEduId}
                  className={`tab-btn ${edu.id === activeEduId ? 'active' : ''}`}
                  onClick={() => setActiveEduId(edu.id)}
                >
                  {edu.id.toUpperCase()} Book
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {PORTFOLIO.education.map((edu) => (
                <div
                  key={edu.id}
                  className="exhibit-box"
                  style={{ borderColor: edu.id === activeEduId ? 'rgba(242,185,73,0.48)' : undefined }}
                >
                  <span className="pill pill-gold">{edu.period}</span>
                  <h3 style={{ margin: '0.6rem 0 0.2rem', fontSize: '1.12rem' }}>{edu.degree}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{edu.institution}</p>
                  {edu.note && <p style={{ margin: '0.25rem 0 0', fontSize: '0.83rem', color: 'var(--text-muted)' }}>{edu.note}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6 · Exhibition Gallery: Two Distinct Certification Frames */}
        {activePanel === 'gallery' && (
          <div>
            <div className="tab-strip" role="tablist" aria-label="Certification frames">
              {PORTFOLIO.certifications.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  role="tab"
                  aria-selected={cert.id === activeCertId}
                  className={`tab-btn ${cert.id === activeCertId ? 'active' : ''}`}
                  onClick={() => setActiveCertId(cert.id)}
                >
                  {cert.title}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {PORTFOLIO.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="exhibit-box"
                  style={{ borderColor: cert.id === activeCertId ? 'rgba(45,212,191,0.5)' : undefined }}
                >
                  <span className="pill pill-teal">Issued by {cert.issuer}</span>
                  <h3 style={{ margin: '0.6rem 0 0.2rem', fontSize: '1.12rem' }}>{cert.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                    Official certificate previews, dates, and credential IDs will be displayed once provided.
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8 · Lakeside Mailbox: About & Contact */}
        {activePanel === 'lakeside' && (
          <div className="exhibit-box">
            <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              Based in <strong style={{ color: '#fff' }}>{PORTFOLIO.location}</strong>. {PORTFOLIO.seeking} Outside coding, I enjoy cricket, kabaddi, and exploring new technologies — check out the cricket bat on the porch and the kabaddi court beside the river!
            </p>
            <div style={{ marginTop: '1.25rem' }}>
              <ContactActions />
            </div>
            <div style={{ marginTop: '1rem' }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => openDestination('resume')}>
                Open in-world Résumé <ArrowRight size={13} />
              </button>
            </div>
          </div>
        )}

        {/* 9 · Plaza Lectern: Accessible In-World Résumé */}
        {activePanel === 'resume' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="pill pill-teal">Single-source résumé from portfolio data</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to="/resume" className="btn btn-gold btn-sm">
                  <Printer size={14} /> Open Print / Save PDF page
                </Link>
              </div>
            </div>
            <div className="exhibit-box">
              <strong style={{ fontSize: '1.12rem' }}>{PORTFOLIO.name}</strong>
              <div style={{ color: 'var(--gold-400)', fontSize: '0.9rem', fontWeight: 600 }}>{PORTFOLIO.role} · {PORTFOLIO.location}</div>
              <p style={{ margin: '0.6rem 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {PORTFOLIO.heroIntro}
              </p>
              <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '0.9rem 0' }} />
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <div><strong style={{ color: '#fff' }}>Experience:</strong> {PORTFOLIO.experience[0].role} — {PORTFOLIO.experience[0].company} ({PORTFOLIO.experience[0].period})</div>
                <div style={{ marginTop: '0.4rem' }}><strong style={{ color: '#fff' }}>Education:</strong> {PORTFOLIO.education.map((e) => `${e.degree}, ${e.institution} (${e.period})`).join(' · ')}</div>
                <div style={{ marginTop: '0.4rem' }}><strong style={{ color: '#fff' }}>Certifications:</strong> {PORTFOLIO.certifications.map((c) => `${c.title} (${c.issuer})`).join(' · ')}</div>
                <div style={{ marginTop: '0.4rem' }}><strong style={{ color: '#fff' }}>Projects:</strong> {PORTFOLIO.projects.map((p) => `${p.number} ${p.title}`).join(' · ')}</div>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <ContactActions compact />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
