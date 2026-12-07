import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { INDUSTRIES } from '../data/landingData';

const INDUSTRY_KEYS = Object.keys(INDUSTRIES);

export default function IndustriesSection() {
  const [selectedKey, setSelectedKey] = useState('fintech');
  const activeData = INDUSTRIES[selectedKey];

  return (
    <section id="industries" className="section industries-section">
      <div className="container">
        <div className="industries-layout">
          <motion.div
            className="industries-left"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">Domain Expertise</span>
            <h2 className="section-title">
              Tailored Software Across <span className="text-gradient">High-Impact Industries</span>
            </h2>
            <p className="section-desc">
              Select an industry to inspect how Samsonstech architects custom platforms for
              specialized compliance, throughput, and user-experience demands.
            </p>

            <div className="industry-tabs" role="tablist" aria-label="Industries">
              {INDUSTRY_KEYS.map((key) => {
                const isActive = key === selectedKey;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`industry-tab ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedKey(key)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="industry-active-pill"
                        className="industry-tab-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    <span className="industry-tab-label">{INDUSTRIES[key].label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="industries-right"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="industry-panel" role="tabpanel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedKey}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="panel-header">
                    <span className="panel-badge">{activeData.label}</span>
                    <span className="panel-code">CUSTOM ARCHITECTURE</span>
                  </div>
                  <h3>{activeData.title}</h3>
                  <p>{activeData.desc}</p>

                  <div className="panel-highlights">
                    <div className="highlight-box">
                      <small>Key Deliverables</small>
                      <ul>
                        {activeData.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="highlight-box">
                      <small>Built-In Standards</small>
                      <ul>
                        {activeData.standards.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
