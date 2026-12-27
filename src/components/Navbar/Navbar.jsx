import React, { useEffect, useState } from 'react';
import MonogramLogo from '../Logo/MonogramLogo';
import { NAV_ITEMS, PERSONAL } from '../../data/portfolioData';
import './Navbar.css';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  const saved = window.localStorage.getItem('portfolio-theme');
  return saved === 'light' || saved === 'dark' ? saved : 'dark';
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f4f7fc' : '#050914');
    }
  }, [theme]);

  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const next = window.scrollY > 24;
        setScrolled((prev) => (prev === next ? prev : next));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${menuOpen ? 'navbar--menu-open' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#home"
            className="navbar__brand"
            aria-label={`${PERSONAL.shortName} — Home`}
            onClick={() => handleLinkClick('home')}
          >
            <span className="navbar__logo">
              <MonogramLogo size={38} />
            </span>
            <span className="navbar__brand-text">
              <span className="navbar__brand-name">ANIL</span>
              <span className="navbar__brand-role">UI/UX DESIGN</span>
            </span>
          </a>

          <nav className="navbar__nav" aria-label="Primary navigation">
            <ul className="navbar__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id} className="navbar__item">
                  <a
                    href={item.href}
                    className={`navbar__link ${activeId === item.id ? 'navbar__link--active' : ''}`}
                    onClick={() => handleLinkClick(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__theme-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <a
              href="#contact"
              className="navbar__cta"
              onClick={() => handleLinkClick('contact')}
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Kept outside <header> so backdrop-filter never clips position: fixed drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${scrolled ? 'mobile-drawer--scrolled' : ''} ${menuOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-drawer__list">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.id} className="mobile-drawer__item">
              <a
                href={item.href}
                className={`mobile-drawer__link ${activeId === item.id ? 'mobile-drawer__link--active' : ''}`}
                onClick={() => handleLinkClick(item.id)}
              >
                <span className="mobile-drawer__index">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-drawer__footer">
          <a href={`mailto:${PERSONAL.email}`} className="mobile-drawer__contact">
            {PERSONAL.email}
          </a>
          <span>{PERSONAL.location}</span>
        </div>
      </div>
    </>
  );
}
