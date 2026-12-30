import { Link, useLocation } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';

export function SiteNav() {
  const { pathname } = useLocation();

  return (
    <header className="site-nav no-print">
      <div className="site-nav-inner">
        <Link to="/" className="site-brand" aria-label="Return to Crafted by Code 3D village">
          <span className="dg-monogram" aria-hidden="true">
            <span>D</span>
            <span>G</span>
          </span>
          <span style={{ fontSize: '0.94rem', letterSpacing: '-0.01em' }}>{PORTFOLIO.brand}</span>
        </Link>

        <nav className="site-links" aria-label="Portfolio navigation">
          <Link to="/recruiter#experience" className={pathname === '/recruiter' ? 'active' : ''}>
            Recruiter view
          </Link>
          <Link to="/recruiter#projects">Projects</Link>
          <Link to="/lab" className={pathname === '/lab' ? 'active' : ''}>
            API Lab
          </Link>
          <Link to="/resume" className={pathname === '/resume' ? 'active' : ''}>
            Résumé
          </Link>
          <a href={PORTFOLIO.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <Link to="/recruiter#contact">Contact</Link>
          <Link to="/" className="btn btn-gold btn-sm">
            <Compass size={14} /> Explore village
          </Link>
        </nav>
      </div>
    </header>
  );
}
