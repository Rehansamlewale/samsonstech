import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SOLUTIONS, SOLUTION_CATEGORIES } from '../data/landingData';
import SpotlightCard from './SpotlightCard';

export default function SolutionsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSolutions =
    activeCategory === 'all'
      ? SOLUTIONS
      : SOLUTIONS.filter((item) => item.category === activeCategory);

  return (
    <section id="solutions" className="section solutions-section">
      <div className="container">
        <div className="solutions-header-row">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <span className="section-eyebrow">What We Engineer</span>
            <h2 className="section-title">
              Custom Software Built <span className="text-gradient">Around Your Goals</span>
            </h2>
            <p className="section-desc">
              Off-the-shelf tools force your team to compromise. We build purpose-fit software
              systems tailored to your domain, security posture, and customer experience.
            </p>
          </motion.div>

          <div className="filter-pills" role="tablist" aria-label="Filter software solutions">
            {SOLUTION_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="solution-filter-pill"
                      className="filter-pill-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="filter-pill-label">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="solutions-grid">
          <AnimatePresence mode="popLayout">
            {filteredSolutions.map((item, idx) => (
              <motion.div
                key={item.num}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -10 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <SpotlightCard className="solution-card" initialY={0}>
                  <div className="solution-top">
                    <span className="solution-num">{item.num}</span>
                    <span className="solution-badge">{item.badge}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ul className="solution-list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
