import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PERSONAL } from '../../data/portfolioData';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact__reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL.email}`;
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="contact section-block">
      <div className="container">
        <div className="contact__card contact__reveal">
          <div className="contact__border" aria-hidden="true" />
          <div className="contact__glow contact__glow--left" aria-hidden="true" />
          <div className="contact__glow contact__glow--right" aria-hidden="true" />

          <div className="contact__grid">
            {/* Left Heading & CTAs */}
            <div className="contact__main">
              <div className="section-eyebrow">
                <span className="section-eyebrow__line" aria-hidden="true" />
                <span>08 — CONTACT</span>
              </div>

              <h2 className="contact__heading">
                LET&apos;S CREATE SOMETHING{' '}
                <span className="contact__heading-accent">MEANINGFUL.</span>
              </h2>

              <p className="contact__subtitle">
                I&apos;m currently looking for UI/UX Design Internship opportunities. Have an
                opportunity or a creative idea? Let&apos;s connect.
              </p>

              <div className="contact__actions">
                <a href={`mailto:${PERSONAL.email}`} className="btn btn--primary">
                  <span>SEND AN EMAIL</span>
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
                </a>

                <a
                  href={PERSONAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--glass"
                >
                  <span>LINKEDIN</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href={PERSONAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--glass"
                >
                  <span>GITHUB</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            {/* Right Contact Details Panel */}
            <div className="contact__details">
              <div className="contact__detail-item">
                <span className="contact__detail-label">NAME</span>
                <span className="contact__detail-value">{PERSONAL.shortName}</span>
              </div>

              <div className="contact__detail-item">
                <span className="contact__detail-label">EMAIL</span>
                <div className="contact__email-row">
                  <a href={`mailto:${PERSONAL.email}`} className="contact__detail-link">
                    {PERSONAL.email}
                  </a>
                  <button
                    type="button"
                    className="contact__copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? 'COPIED' : 'COPY'}
                  </button>
                </div>
              </div>

              <div className="contact__detail-item">
                <span className="contact__detail-label">PHONE</span>
                <a
                  href={`tel:${PERSONAL.phone.replace(/\s+/g, '')}`}
                  className="contact__detail-link"
                >
                  {PERSONAL.phone}
                </a>
              </div>

              <div className="contact__detail-item">
                <span className="contact__detail-label">LOCATION</span>
                <span className="contact__detail-value">{PERSONAL.location}</span>
              </div>

              <div className="contact__status-pill">
                <span className="hero__status-dot" aria-hidden="true" />
                <span>{PERSONAL.status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
