import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = [
  { id: 'all', label: 'ALL EXPERTISE' },
  { id: 'design', label: 'DESIGN' },
  { id: 'motion', label: 'MOTION' },
  { id: 'tech', label: 'TECH' },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.group === activeFilter);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills__header-reveal',
        { y: 26, opacity: 0 },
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
        '.skill-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.skills__grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--mx', `${x}%`);
    e.currentTarget.style.setProperty('--my', `${y}%`);
  };

  return (
    <section id="skills" ref={sectionRef} className="skills section-block">
      <div className="container">
        <div className="skills__header">
          <div>
            <div className="section-eyebrow skills__header-reveal">
              <span className="section-eyebrow__line" aria-hidden="true" />
              <span>02 — SKILLS &amp; EXPERTISE</span>
            </div>
            <h2 className="section-heading skills__header-reveal">
              Where design meets logic.
            </h2>
            <p className="section-lead skills__lead skills__header-reveal">
              A focused blend of UI/UX fundamentals, visual storytelling, motion graphics, and
              technical fluency built to craft thoughtful digital experiences.
            </p>
          </div>

          <div
            className="skills__filters skills__header-reveal"
            role="tablist"
            aria-label="Filter skills by discipline"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.id}
                className={`skills__filter-btn ${
                  activeFilter === filter.id ? 'skills__filter-btn--active' : ''
                }`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`skills__grid ${activeFilter !== 'all' ? 'skills__grid--filtered' : ''}`}>
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className={`skill-card ${category.featured && activeFilter === 'all' ? 'skill-card--featured' : ''}`}
              onMouseMove={handleCardPointerMove}
            >
              <div className="skill-card__spotlight" aria-hidden="true" />

              <div className="skill-card__top">
                <span className="skill-card__index">{category.index}</span>
                <span className="skill-card__count">
                  {String(category.skills.length).padStart(2, '0')} SKILLS
                </span>
              </div>

              <h3 className="skill-card__title">{category.title}</h3>
              <p className="skill-card__subtitle">{category.subtitle}</p>

              <ul className="skill-card__list">
                {category.skills.map((skill) => (
                  <li key={skill} className="skill-card__chip">
                    <span className="skill-card__chip-dot" aria-hidden="true" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
