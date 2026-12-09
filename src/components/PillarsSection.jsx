import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, Headphones, Rocket, TrendingUp } from 'lucide-react';
import pillarsBannerImg from '../../images and video/Samsonstech_Together_for_a_Lifetime_no_men.png';
import { PILLARS } from '../data/landingData';

const ICON_MAP = {
  rocket: Rocket,
  handshake: Handshake,
  headset: Headphones,
  trending: TrendingUp,
};

export default function PillarsSection() {
  return (
    <section id="pillars" className="tw-pillars-section">
      <div className="tw-container">
        <motion.div
          className="tw-section-head centered"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="tw-eyebrow-pill">OUR PHILOSOPHY // TOGETHER FOR A LIFETIME &infin;</span>
          <h2 className="tw-h2">
            Built Around Four <span className="tw-blue-grad">Unwavering Pillars.</span>
          </h2>
          <p className="tw-lead-muted">
            One dedicated team for architecture, custom engineering, deployment, and lifetime care
            &mdash; so nothing ever falls through the cracks.
          </p>
        </motion.div>

        <motion.div
          className="tw-pillars-banner"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={pillarsBannerImg}
            alt="Samsonstech — Together for a Lifetime: Build Innovative Solutions, Trusted Partnership, Lifetime Support, Grow Together"
            loading="lazy"
          />
          <div className="tw-pillars-banner-bar">
            <span>SAMSONSTECH PROMISE</span>
            <p>From Day-One Blueprint to Multi-Year Enterprise Scale</p>
          </div>
        </motion.div>

        <div className="tw-pillars-grid">
          {PILLARS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon] || Rocket;
            return (
              <motion.article
                key={pillar.id}
                className="tw-pillar-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <div className="tw-pillar-top">
                  <div className="tw-pillar-icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <span className="tw-pillar-badge">{pillar.metric}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
