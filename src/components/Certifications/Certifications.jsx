import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATIONS } from '../../data/portfolioData';
import './Certifications.css';

gsap.registerPlugin(ScrollTrigger);

export default function Certifications() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cert__reveal',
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
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="certifications" ref={sectionRef} className="certifications section-block">
      <div className="container">
        <div className="certifications__header">
          <div className="section-eyebrow cert__reveal">
            <span className="section-eyebrow__line" aria-hidden="true" />
            <span>07 — CERTIFICATIONS</span>
          </div>
          <h2 className="section-heading cert__reveal">
            Verified credentials.
          </h2>
        </div>

        <div className="certifications__grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.id} className="cert-card cert__reveal">
              <div className="cert-card__icon" aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              </div>
              <div className="cert-card__body">
                <span className="cert-card__label">CERTIFICATION</span>
                <h3 className="cert-card__title">{cert.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
