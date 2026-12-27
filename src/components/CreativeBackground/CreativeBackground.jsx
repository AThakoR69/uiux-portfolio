import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CREATIVE_PILLARS } from '../../data/portfolioData';
import './CreativeBackground.css';

gsap.registerPlugin(ScrollTrigger);

export default function CreativeBackground() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.creative__header-reveal',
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
        '.creative-row',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.creative__list',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="creative-background" ref={sectionRef} className="creative section-block">
      <div className="container">
        <div className="creative__header">
          <div>
            <div className="section-eyebrow creative__header-reveal">
              <span className="section-eyebrow__line" aria-hidden="true" />
              <span>04 — CREATIVE BACKGROUND</span>
            </div>
            <h2 className="section-heading creative__header-reveal">
              Shaped by craft, rhythm &amp; storytelling.
            </h2>
          </div>

          <p className="section-lead creative__lead creative__header-reveal">
            Before focusing deeply on UI/UX systems, my curiosity grew through visual design,
            editing timelines, motion experiments, and creative problem solving.
          </p>
        </div>

        <div className="creative__list">
          {CREATIVE_PILLARS.map((pillar) => (
            <article key={pillar.index} className="creative-row">
              <div className="creative-row__accent" aria-hidden="true" />

              <span className="creative-row__index">{pillar.index}</span>

              <div className="creative-row__heading-col">
                <h3 className="creative-row__title">{pillar.title}</h3>
                <span className="creative-row__tag">{pillar.tag}</span>
              </div>

              <p className="creative-row__desc">{pillar.description}</p>

              <span className="creative-row__arrow" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
