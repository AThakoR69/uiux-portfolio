import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CREATIVE_TOOLS } from '../../data/portfolioData';
import './Tools.css';

gsap.registerPlugin(ScrollTrigger);

function ToolLogo({ id }) {
  switch (id) {
    case 'figma':
      return (
        <svg viewBox="0 0 38 57" className="tool-logo-svg" aria-hidden="true">
          {/* Top-left: orange-red */}
          <path
            d="M9.5 0H19V19H9.5A9.5 9.5 0 0 1 9.5 0Z"
            fill="#F24E1E"
          />
          {/* Top-right: coral */}
          <path
            d="M19 0H28.5A9.5 9.5 0 0 1 28.5 19H19V0Z"
            fill="#FF7262"
          />
          {/* Middle-left: purple */}
          <path
            d="M9.5 19H19V38H9.5A9.5 9.5 0 0 1 9.5 19Z"
            fill="#A259FF"
          />
          {/* Middle-right: blue circle */}
          <circle cx="28.5" cy="28.5" r="9.5" fill="#1ABCFE" />
          {/* Bottom-left: green droplet */}
          <path
            d="M9.5 38H19V47.5A9.5 9.5 0 1 1 9.5 38Z"
            fill="#0ACF83"
          />
        </svg>
      );
    case 'illustrator':
      return (
        <svg viewBox="0 0 48 48" className="tool-logo-svg tool-logo-svg--square" aria-hidden="true">
          <rect x="2" y="2" width="44" height="44" rx="10" fill="#330000" stroke="#FF9A00" strokeWidth="2.2" />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#FF9A00"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="20"
            fontWeight="700"
          >
            Ai
          </text>
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 48 48" className="tool-logo-svg tool-logo-svg--square" aria-hidden="true">
          <defs>
            <linearGradient id="canvaGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="22" fill="url(#canvaGrad)" />
          <text
            x="24"
            y="31"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontSize="23"
            fontWeight="700"
          >
            C
          </text>
        </svg>
      );
    case 'after-effects':
      return (
        <svg viewBox="0 0 48 48" className="tool-logo-svg tool-logo-svg--square" aria-hidden="true">
          <rect x="2" y="2" width="44" height="44" rx="10" fill="#00005B" stroke="#9999FF" strokeWidth="2.2" />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#9999FF"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="20"
            fontWeight="700"
          >
            Ae
          </text>
        </svg>
      );
    case 'premiere-pro':
      return (
        <svg viewBox="0 0 48 48" className="tool-logo-svg tool-logo-svg--square" aria-hidden="true">
          <rect x="2" y="2" width="44" height="44" rx="10" fill="#00005B" stroke="#EA77FF" strokeWidth="2.2" />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#EA77FF"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="20"
            fontWeight="700"
          >
            Pr
          </text>
        </svg>
      );
    case 'blender':
    default:
      return (
        <svg viewBox="0 0 48 48" className="tool-logo-svg tool-logo-svg--square" aria-hidden="true">
          <path
            d="M18.5 11.5h11.5l10 8.5c2.2 2 3.5 4.8 3.5 7.9 0 6.2-5.4 11.1-12 11.1s-12-4.9-12-11.1c0-2 .6-3.9 1.6-5.6L9 26.5l-4.5-3.2L19 18l-5-4.3 4.5-2.2Z"
            fill="#F5792A"
          />
          <circle cx="31.5" cy="27.8" r="7.2" fill="#FFFFFF" />
          <circle cx="31.5" cy="27.8" r="3.9" fill="#265787" />
        </svg>
      );
  }
}

export default function Tools() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tools__header-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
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
        '.tool-card',
        { y: 26, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.tools__grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const marqueeItems = [...CREATIVE_TOOLS, ...CREATIVE_TOOLS];

  return (
    <section id="tools" ref={sectionRef} className="tools section-block">
      <div className="container">
        <div className="tools__header">
          <div className="section-eyebrow tools__header-reveal">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>03 — DESIGN &amp; CREATIVE TOOLS</span>
          </div>
          <h2 className="section-heading tools__header-reveal">
            The creative stack.
          </h2>
          <p className="section-lead tools__lead tools__header-reveal">
            Industry tools I use to design interfaces, craft vector artwork, animate motion
            graphics, edit stories, and experiment with 3D visuals.
          </p>
        </div>

        <div className="tools__grid">
          {CREATIVE_TOOLS.map((tool) => (
            <article
              key={tool.id}
              className="tool-card"
              style={{
                '--tool-accent': tool.accent,
                '--tool-glow': tool.glow,
              }}
            >
              <div className="tool-card__glow" aria-hidden="true" />
              <div className="tool-card__icon-wrap">
                <ToolLogo id={tool.id} />
              </div>
              <div className="tool-card__info">
                <h3 className="tool-card__name">{tool.name}</h3>
                <span className="tool-card__category">{tool.category}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Subtle Continuous Horizontal Marquee */}
      <div className="tools__marquee" aria-hidden="true">
        <div className="tools__marquee-track">
          {marqueeItems.map((tool, idx) => (
            <span key={`${tool.id}-${idx}`} className="tools__marquee-item">
              <span className="tools__marquee-dot" style={{ backgroundColor: tool.accent }} />
              <span>{tool.name}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
