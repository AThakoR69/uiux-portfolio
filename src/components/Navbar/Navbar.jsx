import React, { useEffect, useState } from 'react';
import MonogramLogo from '../Logo/MonogramLogo';
import { NAV_ITEMS, PERSONAL } from '../../data/portfolioData';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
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

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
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

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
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
    </header>
  );
}
