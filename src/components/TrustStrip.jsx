import React from 'react';
import { motion } from 'framer-motion';
import { TRUST_STRIP } from '../data/landingData';

export default function TrustStrip() {
  return (
    <section className="tw-trust-strip" aria-label="Core engineering strengths">
      <div className="tw-container tw-trust-grid">
        {TRUST_STRIP.map((item, idx) => (
          <motion.div
            key={item.num}
            className="tw-trust-item"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: idx * 0.07 }}
          >
            <span className="tw-trust-num">{item.num}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
