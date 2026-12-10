import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SERVICES_MATRIX } from '../data/landingData';

export default function SolutionsSection() {
  return (
    <section id="solutions" className="tw-matrix-section">
      <div className="twx-bg-word" aria-hidden="true">
        SOFTWARE
      </div>

      <div className="tw-container twx-inner">
        <motion.div
          className="twx-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="twx-pill">OUR SERVICES // WHAT WE DO</span>
            <h2 className="tw-h2-light">
              Platforms. ERP. <span className="tw-blue-grad">Applied AI.</span>
            </h2>
          </div>
          <p className="twx-intro">
            One engineering partner for the custom software your team runs on, the apps your
            customers love, and the cloud systems that scale them. Start with one system, or build
            your entire digital core.
          </p>
        </motion.div>

        <div className="twx-list">
          {SERVICES_MATRIX.map((srv, idx) => (
            <motion.article
              key={srv.num}
              className="twx-service"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
            >
              <div className="twx-service-number">{srv.num}</div>

              <div className="twx-service-main">
                <div className="twx-title-row">
                  <h3>{srv.title}</h3>
                  <span className="twx-tag">{srv.tag}</span>
                  {srv.idealFor && <span className="twx-ideal-for">Ideal for: {srv.idealFor}</span>}
                </div>
                <p>{srv.description}</p>
                <div className="twx-service-links">
                  {srv.links.map((label) => (
                    <a key={label} href="#contact">
                      {label} <ArrowRight size={13} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="twx-service-cta">
                <a href="#contact" className="twx-arrow-btn" aria-label={`Inquire about ${srv.title}`}>
                  <ArrowRight size={18} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="twx-footer-cta">
          <span>Not sure where to start?</span>
          <a href="#contact">
            Let our architects map the right solution <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
