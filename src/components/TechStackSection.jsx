import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '../data/landingData';

function MarqueeTrack({ items, reverse = false }) {
  const repeated = [...items, ...items];
  return (
    <div className="marquee-viewport">
      <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}>
        {repeated.map((tech, idx) => (
          <span key={`${tech}-${idx}`} className="marquee-chip">
            <span className="marquee-dot" />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="section tech-section">
      <div className="container">
        <motion.div
          className="section-header centered"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">Modern Engineering Stack</span>
          <h2 className="section-title">
            Proven Technologies. <span className="text-gradient">Zero Lock-In.</span>
          </h2>
          <p className="section-desc">
            We select battle-tested frameworks and cloud services aligned with your product&rsquo;s
            longevity, security compliance, and throughput demands.
          </p>
        </motion.div>

        <motion.div
          className="marquee-stack-shell"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <MarqueeTrack items={MARQUEE_ROW_ONE} />
          <MarqueeTrack items={MARQUEE_ROW_TWO} reverse />
        </motion.div>

        <motion.div
          className="comparison-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="comparison-col comparison-them">
            <h4>Generic Agencies &amp; Templates</h4>
            <ul>
              <li>
                <X size={16} className="cmp-icon-bad" />
                <span>Rigid off-the-shelf themes forced to fit your workflow</span>
              </li>
              <li>
                <X size={16} className="cmp-icon-bad" />
                <span>Disappearing support right after final invoice</span>
              </li>
              <li>
                <X size={16} className="cmp-icon-bad" />
                <span>Hidden vendor lock-in and tangled, undocumented code</span>
              </li>
              <li>
                <X size={16} className="cmp-icon-bad" />
                <span>Slow communication through layers of middlemen</span>
              </li>
            </ul>
          </div>

          <div className="comparison-col comparison-us">
            <h4>The Samsonstech Standard</h4>
            <ul>
              <li>
                <Check size={16} className="cmp-icon-good" />
                <span>100% custom software engineered around your business logic</span>
              </li>
              <li>
                <Check size={16} className="cmp-icon-good" />
                <span>
                  <strong>Lifetime Support &infin;</strong> with proactive monitoring &amp; SLAs
                </span>
              </li>
              <li>
                <Check size={16} className="cmp-icon-good" />
                <span>Clean, documented repositories with full client IP ownership</span>
              </li>
              <li>
                <Check size={16} className="cmp-icon-good" />
                <span>Direct collaboration with senior architects &amp; engineers</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
