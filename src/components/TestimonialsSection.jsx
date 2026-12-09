import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/landingData';

export default function TestimonialsSection() {
  return (
    <section className="tw-testimonials-section">
      <div className="tw-container">
        <motion.div
          className="tw-section-head centered"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="tw-eyebrow-pill">CLIENT IMPACT</span>
          <h2 className="tw-h2">
            Words of Praise From <span className="tw-blue-grad">Teams We Build With.</span>
          </h2>
        </motion.div>

        <div className="tw-testimonials-grid">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.author}
              className="tw-testimonial-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className="tw-t-top">
                <Quote size={22} className="tw-t-quote-icon" />
                <span className="tw-t-metric">{item.metric}</span>
              </div>
              <p className="tw-t-text">&ldquo;{item.quote}&rdquo;</p>
              <div className="tw-t-author">
                <strong>{item.author}</strong>
                <span>{item.role}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
