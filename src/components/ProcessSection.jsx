import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/landingData';

export default function ProcessSection() {
  return (
    <section id="process" className="tw-process-redesign">
      <div className="tw-container">
        <motion.div
          className="tw-pr-head"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="tw-eyebrow-dark">HOW WE WORK // METHODOLOGY</span>
          <h2 className="tw-h2-white">How We Work.</h2>
          <p className="tw-pr-sub">
            A clear four-step engineering process, so you always know what is being built, why, and
            when it ships.
          </p>
        </motion.div>

        <div className="tw-pr-grid">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.article
              key={item.step}
              className="tw-pr-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <span className="tw-pr-num">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
