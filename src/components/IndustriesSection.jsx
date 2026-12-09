import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { INDUSTRIES } from '../data/landingData';

const INDUSTRY_KEYS = Object.keys(INDUSTRIES);

export default function IndustriesSection() {
  const [selectedKey, setSelectedKey] = useState('fintech');
  const activeData = INDUSTRIES[selectedKey];

  return (
    <section id="industries" className="tw-industries-dark">
      <div className="tw-container tw-industries-layout">
        <motion.div
          className="tw-industries-left"
          initial={{ opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="tw-eyebrow-dark">WHO WE WORK WITH // INDUSTRIES</span>
          <h2 className="tw-h2-white">Who We Work With.</h2>
          <p className="tw-ind-sub">
            Select a domain to see how Samsonstech engineers custom platforms tailored to
            specialized compliance, throughput, and user-experience demands.
          </p>

          <div className="tw-ind-tabs" role="tablist" aria-label="Industries">
            {INDUSTRY_KEYS.map((key) => {
              const isActive = key === selectedKey;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`tw-ind-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedKey(key)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tw-ind-pill"
                      className="tw-ind-tab-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="tw-ind-tab-label">{INDUSTRIES[key].label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="tw-industries-right"
          initial={{ opacity: 0, x: 22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="tw-ind-panel" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedKey}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26 }}
              >
                <div className="tw-ind-panel-head">
                  <span className="tw-ind-badge">{activeData.label}</span>
                  <span className="tw-ind-code">CUSTOM ARCHITECTURE</span>
                </div>
                <h3>{activeData.title}</h3>
                <p>{activeData.desc}</p>

                <div className="tw-ind-highlights">
                  <div className="tw-ind-box">
                    <small>Key Deliverables</small>
                    <ul>
                      {activeData.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="tw-ind-box">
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
    </section>
  );
}
