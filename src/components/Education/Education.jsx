import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDUCATION_TIMELINE } from '../../data/portfolioData';
import './Education.css';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.education__header-reveal',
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
        '.timeline-item',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.education__timeline',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={sectionRef} className="education section-block">
      <div className="container">
        <div className="education__header">
          <div className="section-eyebrow education__header-reveal">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>06 — EDUCATION</span>
          </div>
          <h2 className="section-heading education__header-reveal">
            Academic timeline.
          </h2>
          <p className="section-lead education__lead education__header-reveal">
            A progressive computer applications and IT foundation supporting my journey into UI/UX
            design and digital product thinking.
          </p>
        </div>

        <div className="education__timeline">
          <div className="education__rail" aria-hidden="true" />

          {EDUCATION_TIMELINE.map((edu) => (
            <article
              key={edu.id}
              className={`timeline-item ${edu.current ? 'timeline-item--current' : ''}`}
            >
              <div className="timeline-item__node" aria-hidden="true">
                <span className="timeline-item__dot" />
              </div>

              <div className="timeline-item__card">
                <div className="timeline-item__top">
                  <span className="timeline-item__period">{edu.period}</span>
                  {edu.current && (
                    <span className="timeline-item__badge">CURRENT</span>
                  )}
                </div>

                <h3 className="timeline-item__degree">{edu.degree}</h3>
                <p className="timeline-item__institution">{edu.institution}</p>

                {edu.note && (
                  <p className="timeline-item__note">{edu.note}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
