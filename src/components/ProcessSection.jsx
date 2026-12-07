import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/landingData';
import SpotlightCard from './SpotlightCard';

export default function ProcessSection() {
  return (
    <section id="process" className="section process-section">
      <div className="container">
        <motion.div
          className="section-header centered"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">How We Deliver</span>
          <h2 className="section-title">
            From Concept to <span className="text-gradient">Production Precision</span>
          </h2>
          <p className="section-desc">
            A disciplined, transparent four-stage engineering methodology that eliminates guesswork
            and keeps every milestone on schedule.
          </p>
        </motion.div>

        <div className="process-wrapper">
          <div className="process-beam-track" aria-hidden="true">
            <motion.div
              className="process-beam-pulse"
              animate={{ x: ['-20%', '120%'] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <div className="process-timeline">
            {PROCESS_STEPS.map((item, idx) => (
              <SpotlightCard key={item.step} className="process-step" delay={idx * 0.08}>
                <div className="step-head">
                  <div className="step-marker">{item.step}</div>
                  <span className="step-duration">{item.duration}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
