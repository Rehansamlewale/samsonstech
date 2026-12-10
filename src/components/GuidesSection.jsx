import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Globe2, Sparkles } from 'lucide-react';
import { BUYER_GUIDES, GLOBAL_REGIONS } from '../data/landingData';

export default function GuidesSection() {
  const [activeId, setActiveId] = useState(BUYER_GUIDES[0].id);
  const activeGuide = BUYER_GUIDES.find((g) => g.id === activeId) || BUYER_GUIDES[0];

  return (
    <section id="guides" className="tw-guides-section">
      <div className="tw-container">
        <div className="tw-guides-head">
          <div>
            <span className="tw-eyebrow-pill">
              <BookOpen size={13} style={{ marginRight: 6 }} />
              SOFTWARE BUYER GUIDES // INSIGHTS
            </span>
            <h2 className="tw-h2">
              Answers Before You <span className="tw-blue-grad">Build.</span>
            </h2>
          </div>
          <p className="tw-lead-muted">
            Practical engineering guides answering the exact questions founders, CTOs, and
            operations teams research before investing in custom software.
          </p>
        </div>

        <div className="tw-guides-grid">
          {/* Interactive Question Selector */}
          <div className="tw-guides-list" role="tablist" aria-label="Software Buyer Guides">
            {BUYER_GUIDES.map((guide) => {
              const isSelected = guide.id === activeId;
              return (
                <button
                  key={guide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`tw-guide-tab ${isSelected ? 'active' : ''}`}
                  onClick={() => setActiveId(guide.id)}
                >
                  <span className="tw-guide-tag">{guide.tag}</span>
                  <strong>{guide.question}</strong>
                </button>
              );
            })}
          </div>

          {/* Direct AEO/GEO Answer & Takeaways Card */}
          <div className="tw-guide-detail" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeGuide.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
              >
                <div className="tw-guide-detail-top">
                  <span className="tw-guide-pill">
                    <Sparkles size={13} /> {activeGuide.tag}
                  </span>
                </div>
                <h3>{activeGuide.question}</h3>
                <p className="tw-guide-summary">{activeGuide.summary}</p>

                <div className="tw-guide-takeaways">
                  <small>Key Engineering Takeaways</small>
                  <ul>
                    {activeGuide.takeaways.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <a href="#contact" className="tw-guide-cta">
                  <span>Discuss this for your business</span>
                  <ArrowRight size={15} />
                </a>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* Global Delivery Coverage Strip */}
        <div className="tw-global-strip">
          <div className="tw-global-lead">
            <Globe2 size={22} />
            <div>
              <strong>Global Engineering Delivery</strong>
              <span>Serving growth businesses across time zones &amp; compliance standards</span>
            </div>
          </div>
          <div className="tw-global-regions">
            {GLOBAL_REGIONS.map((item) => (
              <div key={item.region} className="tw-region-card">
                <strong>{item.region}</strong>
                <small>{item.focus}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
