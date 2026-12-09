import React from 'react';
import { motion } from 'framer-motion';
import { WHY_CHOOSE } from '../data/landingData';

export default function WhyChooseSection() {
  return (
    <section id="why-us" className="tw-choose-blue-white">
      <div className="tw-container">
        <motion.div
          className="tw-section-head centered"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="tw-eyebrow-pill">THE SAMSONSTECH DIFFERENCE</span>
          <h2 className="tw-h2">
            Why Choose <span className="tw-blue-grad">Samsonstech?</span>
          </h2>
          <p className="tw-lead-muted">
            Built for founders, operations leaders, and enterprises who want reliable custom
            software &mdash; not generic templates or vanishing freelancers.
          </p>
        </motion.div>

        <div className="tw-choose-grid">
          {WHY_CHOOSE.map((item, idx) => (
            <motion.article
              key={item.num}
              className="tw-choose-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.48, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
            >
              <span className="tw-choose-num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
