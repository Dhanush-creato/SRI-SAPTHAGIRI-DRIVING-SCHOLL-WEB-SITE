import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/siteData.js';

export default function Navbar({ onOpenAi }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(`#${entry.target.id}`);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-pill">
        <a href="#home" className="brand-link">
          <img src="/logo_transparent.png" alt="Sri Sapthagiri Driving School Logo" className="brand-logo" />
          <div className="brand-text">
            <span className="brand-title">Sri Sapthagiri</span>
            <span className="brand-sub">Driving School</span>
          </div>
        </a>

        <nav className="nav-links-pill" aria-label="Primary navigation">
          {NAV_LINKS.map((link) =>
            link.href === '#ai-assistant' ? (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenAi?.();
                }}
              >
                {link.label}
              </a>
            ) : (
              <a key={link.href} href={link.href} className={activeId === link.href ? 'active' : ''}>
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="nav-actions">
          <a href="tel:+919945997639" className="btn-nav-call">
            <span>📞</span> Call
          </a>
          <a href="#contact" className="btn-nav-enroll">
            <span>👑</span> Enroll Now
          </a>
        </div>

        <button
          type="button"
          className={`hamburger${menuOpen ? ' open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {NAV_LINKS.map((link) =>
          link.href === '#ai-assistant' ? (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                onOpenAi?.();
              }}
            >
              {link.label}
            </a>
          ) : (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          )
        )}
        <a href="#fee-calculator" onClick={() => setMenuOpen(false)}>
          🧮 Fee Estimator
        </a>
        <a href="#testimonials" onClick={() => setMenuOpen(false)}>
          Reviews
        </a>
        <div className="mobile-menu-ctas">
          <a href="tel:+919945997639" style={{ background: '#f1f5f9', color: '#0f172a' }}>
            📞 Call
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)} style={{ background: '#ea580c', color: '#ffffff' }}>
            👑 Enroll Now
          </a>
        </div>
      </div>
    </header>
  );
}
