import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profilePhoto from '../../assets/profile.jpg';
import { ABOUT_DATA } from '../../data/portfolioData';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

function HighlightIcon({ type }) {
  switch (type) {
    case 'pin':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'academic':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 'compass':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
        </svg>
      );
  }
}

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about__reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about__highlight-card',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.about__highlights',
            start: 'top 84%',
            once: true,
          },
        }
      );

      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px)', () => {
        gsap.fromTo(
          '.about__photo',
          { scale: 1.14, yPercent: -3 },
          {
            scale: 1.08,
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: '.about__media-frame',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about section-block">
      <div className="container about__grid">
        {/* Left Editorial Photo Column */}
        <div className="about__media about__reveal">
          <div className="about__media-glow" aria-hidden="true" />
          <div className="about__media-frame">
            <div className="about__media-border" aria-hidden="true" />
            <div className="about__media-inner">
              <img
                src={profilePhoto}
                alt="Anil Lolvadiya — M.Sc. IT student and aspiring UI/UX Designer"
                className="about__photo"
                loading="lazy"
              />
              <div className="about__media-scrim" aria-hidden="true" />
            </div>

            <div className="about__media-caption">
              <span className="about__media-caption-title">ANIL LOLVADIYA</span>
              <span className="about__media-caption-sub">Ahmedabad, Gujarat • India</span>
            </div>
          </div>
        </div>

        {/* Right Narrative Column */}
        <div className="about__content">
          <div className="section-eyebrow about__reveal">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>{ABOUT_DATA.eyebrow}</span>
          </div>

          <h2 className="section-heading about__heading about__reveal">
            {ABOUT_DATA.heading}
          </h2>

          <div className="about__paragraphs">
            {ABOUT_DATA.paragraphs.map((text, idx) => (
              <p key={idx} className="about__paragraph about__reveal">
                {text}
              </p>
            ))}
          </div>

          <div className="about__highlights">
            {ABOUT_DATA.highlights.map((item) => (
              <div key={item.id} className="about__highlight-card">
                <span className="about__highlight-icon">
                  <HighlightIcon type={item.icon} />
                </span>
                <div className="about__highlight-body">
                  <span className="about__highlight-label">{item.label}</span>
                  <span className="about__highlight-value">{item.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
