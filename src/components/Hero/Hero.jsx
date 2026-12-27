import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profilePhoto from '../../assets/profile-formal.jpg';
import { PERSONAL } from '../../data/portfolioData';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const visualCardRef = useRef(null);
  const photoRef = useRef(null);
  const floatBadgeRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.hero__reveal-item',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, clearProps: 'transform' },
        0.12
      )
        .fromTo(
          '.hero__headline-line-inner',
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.0, stagger: 0.14, clearProps: 'transform' },
          0.22
        )
        .fromTo(
          visualCardRef.current,
          { y: 36, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 1.05, clearProps: 'transform' },
          0.26
        )
        .fromTo(
          floatBadgeRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, clearProps: 'transform' },
          0.62
        )
        .fromTo(
          '.hero__scroll',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.7, clearProps: 'transform' },
          0.78
        );

      // Subtle scroll-linked parallax on desktop only (keeps mobile scroll buttery smooth)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px)', () => {
        gsap.to(photoRef.current, {
          yPercent: 7,
          scale: 1.09,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        gsap.to(floatBadgeRef.current, {
          y: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      });
    }, heroRef);

    // Subtle pointer parallax on desktop
    const card = visualCardRef.current;
    const photo = photoRef.current;
    const badge = floatBadgeRef.current;
    const heroEl = heroRef.current;

    const cardX = card ? gsap.quickTo(card, 'x', { duration: 0.7, ease: 'power3.out' }) : null;
    const cardY = card ? gsap.quickTo(card, 'y', { duration: 0.7, ease: 'power3.out' }) : null;
    const photoX = photo ? gsap.quickTo(photo, 'x', { duration: 0.8, ease: 'power3.out' }) : null;
    const badgeX = badge ? gsap.quickTo(badge, 'x', { duration: 0.6, ease: 'power3.out' }) : null;

    const handleMouseMove = (e) => {
      if (window.innerWidth < 960 || !heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      cardX?.(nx * 14);
      cardY?.(ny * 10);
      photoX?.(nx * -8);
      badgeX?.(nx * 20);
    };

    const handleMouseLeave = () => {
      cardX?.(0);
      cardY?.(0);
      photoX?.(0);
      badgeX?.(0);
    };

    heroEl?.addEventListener('mousemove', handleMouseMove);
    heroEl?.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      heroEl?.removeEventListener('mousemove', handleMouseMove);
      heroEl?.removeEventListener('mouseleave', handleMouseLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section id="home" ref={heroRef} className="hero">
      <div className="container hero__grid">
        {/* Left Content Column */}
        <div className="hero__content">
          <div className="hero__status hero__reveal-item">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{PERSONAL.status}</span>
          </div>

          <div className="hero__eyebrow hero__reveal-item">
            <span className="hero__eyebrow-name">{PERSONAL.name}</span>
            <span className="hero__eyebrow-line" aria-hidden="true" />
            <span className="hero__eyebrow-loc">{PERSONAL.location}</span>
          </div>

          <h1 className="hero__headline">
            <span className="hero__headline-line">
              <span className="hero__headline-line-inner">{PERSONAL.headlineLine1}</span>
            </span>
            <span className="hero__headline-line">
              <span className="hero__headline-line-inner hero__headline-accent">
                {PERSONAL.headlineLine2}
              </span>
            </span>
          </h1>

          <p className="hero__subtitle hero__reveal-item">{PERSONAL.supportingText}</p>

          <div className="hero__ctas hero__reveal-item">
            <a href="#projects" className="btn btn--primary">
              <span>EXPLORE MY WORK</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            <a href="#contact" className="btn btn--glass">
              <span>CONTACT ME</span>
            </a>
          </div>

          <div className="hero__meta hero__reveal-item">
            <span className="hero__meta-item">{PERSONAL.title}</span>
            <div className="hero__socials">
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
              >
                LinkedIn ↗
              </a>
              <span className="hero__social-sep" aria-hidden="true">
                /
              </span>
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
              >
                GitHub ↗
              </a>
              <span className="hero__social-sep" aria-hidden="true">
                /
              </span>
              <a href={`mailto:${PERSONAL.email}`} className="hero__social-link">
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Right Portrait Column */}
        <div className="hero__visual">
          <div className="hero__portrait-glow" aria-hidden="true" />

          <div ref={visualCardRef} className="hero__portrait-card">
            <div className="hero__portrait-border" aria-hidden="true" />
            <div className="hero__portrait-inner">
              <img
                ref={photoRef}
                src={profilePhoto}
                alt="Portrait of Anil Lolvadiya, aspiring UI/UX Designer"
                className="hero__photo"
              />
              <div className="hero__photo-overlay" aria-hidden="true" />
            </div>

            <div ref={floatBadgeRef} className="hero__float-badge">
              <span className="hero__float-badge-label">CREATIVE FOCUS</span>
              <span className="hero__float-badge-value">UI/UX • Visual Design • Motion</span>
            </div>

            <div className="hero__corner-tag" aria-hidden="true">
              <span>PORTFOLIO</span>
              <span>AL</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
        <span className="hero__scroll-text">SCROLL</span>
        <span className="hero__scroll-track" aria-hidden="true">
          <span className="hero__scroll-bar" />
        </span>
      </a>
    </section>
  );
}
