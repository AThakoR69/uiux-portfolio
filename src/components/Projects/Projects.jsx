import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import travelsathiThumb from '../../assets/travelsathi-thumb.jpg';
import { FEATURED_PROJECT } from '../../data/portfolioData';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects__header-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.project-showcase',
        { y: 34, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.95,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.project-showcase',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!detailsOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDetailsOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [detailsOpen]);

  return (
    <section id="projects" ref={sectionRef} className="projects section-block">
      <div className="container">
        <div className="projects__header">
          <div className="section-eyebrow projects__header-reveal">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>05 — FEATURED PROJECT</span>
          </div>
          <h2 className="section-heading projects__header-reveal">
            Selected work.
          </h2>
          <p className="section-lead projects__lead projects__header-reveal">
            A featured build combining scalable web development with intuitive, district-centric
            travel discovery.
          </p>
        </div>

        {/* Large Featured Project Showcase */}
        <article className="project-showcase">
          <div className="project-showcase__border" aria-hidden="true" />

          {/* Actual TravelSathi Thumbnail Preview */}
          <a
            href={FEATURED_PROJECT.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-preview project-preview--media"
            aria-label="Open TravelSathi live website"
          >
            <img
              src={travelsathiThumb}
              alt="TravelSathi — Explore Gujarat thumbnail showcasing Statue of Unity, Rann of Kutch, Rani Ki Vav, and Somnath Temple"
              className="project-preview__img"
            />
            <div className="project-preview__top-badges">
              <span className="project-preview__pill">{FEATURED_PROJECT.badge}</span>
              <span className="project-preview__live-hint">OPEN LIVE ↗</span>
            </div>
          </a>

          {/* Right Info Column */}
          <div className="project-info">
            <div className="project-info__meta">
              <span className="project-info__category">{FEATURED_PROJECT.category}</span>
              <div className="project-info__tech">
                {FEATURED_PROJECT.technology.map((tech) => (
                  <span key={tech} className="project-info__tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <h3 className="project-info__title">{FEATURED_PROJECT.name}</h3>
            <p className="project-info__desc">{FEATURED_PROJECT.description}</p>

            <div className="project-info__features">
              <span className="project-info__features-label">KEY FEATURES</span>
              <ul className="project-info__feature-list">
                {FEATURED_PROJECT.features.map((feat) => (
                  <li key={feat} className="project-info__feature-item">
                    <span className="project-info__feature-dot" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-info__actions">
              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <span>LIVE DEMO</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                className="btn btn--glass"
                onClick={() => setDetailsOpen(true)}
              >
                <span>VIEW PROJECT DETAILS</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>

      {/* Interactive Project Details Modal */}
      {detailsOpen && (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onClick={() => setDetailsOpen(false)}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="travelsathi-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal__header">
              <div>
                <span className="project-modal__eyebrow">
                  {FEATURED_PROJECT.badge} • {FEATURED_PROJECT.technology.join(' | ')}
                </span>
                <h3 id="travelsathi-modal-title" className="project-modal__title">
                  {FEATURED_PROJECT.name}
                </h3>
                <p className="project-modal__category">{FEATURED_PROJECT.category}</p>
              </div>

              <button
                type="button"
                className="project-modal__close"
                aria-label="Close project details"
                onClick={() => setDetailsOpen(false)}
              >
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
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div className="project-modal__body">
              <div className="project-modal__thumb-wrap">
                <img
                  src={travelsathiThumb}
                  alt="TravelSathi thumbnail"
                  className="project-modal__thumb"
                />
              </div>

              <div className="project-modal__block">
                <span className="project-modal__label">PROJECT OVERVIEW</span>
                <p className="project-modal__text">{FEATURED_PROJECT.description}</p>
              </div>

              <div className="project-modal__block">
                <span className="project-modal__label">KEY FEATURES</span>
                <ul className="project-modal__features">
                  {FEATURED_PROJECT.features.map((feat, i) => (
                    <li key={feat} className="project-modal__feature-card">
                      <span className="project-modal__feature-num">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-modal__block">
                <span className="project-modal__label">TECHNOLOGY</span>
                <div className="project-info__tech">
                  {FEATURED_PROJECT.technology.map((tech) => (
                    <span key={tech} className="project-info__tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-modal__actions">
                <a
                  href={FEATURED_PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <span>OPEN LIVE PROJECT</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
