import React from 'react';
import MonogramLogo from '../Logo/MonogramLogo';
import { NAV_ITEMS, PERSONAL } from '../../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__brand-link" aria-label={`${PERSONAL.shortName} — Back to top`}>
              <MonogramLogo size={42} />
              <div className="footer__brand-text">
                <span className="footer__name">{PERSONAL.name}</span>
                <span className="footer__role">UI/UX Designer</span>
              </div>
            </a>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <ul className="footer__nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="footer__nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__socials">
            <a href={`mailto:${PERSONAL.email}`} className="footer__social-link">
              Email
            </a>
            <a
              href={PERSONAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
            >
              LinkedIn ↗
            </a>
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {PERSONAL.name}. All rights reserved.
          </span>
          <span>{PERSONAL.location}</span>
        </div>
      </div>
    </footer>
  );
}
