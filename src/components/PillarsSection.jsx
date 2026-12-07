import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, Headphones, Rocket, TrendingUp } from 'lucide-react';
import pillarsBannerImg from '../../images and video/Samsonstech_Together_for_a_Lifetime_no_men.png';
import { PILLARS } from '../data/landingData';
import SpotlightCard from './SpotlightCard';

const ICON_MAP = {
  rocket: Rocket,
  handshake: Handshake,
  headset: Headphones,
  trending: TrendingUp,
};

export default function PillarsSection() {
  return (
    <section id="pillars" className="section pillars-section">
      <div className="container">
        <motion.div
          className="section-header centered"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Our Core Philosophy</span>
          <h2 className="section-title">
            Together for a <span className="text-gradient">Lifetime &infin;</span>
          </h2>
          <p className="section-desc">
            Great software isn&rsquo;t a one-time handoff. It&rsquo;s a living competitive
            advantage built on four unwavering pillars that guide every line of code we ship.
          </p>
        </motion.div>

        <motion.div
          className="pillars-showcase-banner"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={pillarsBannerImg}
            alt="Samsonstech — Together for a Lifetime: Build Innovative Solutions, Trusted Partnership, Lifetime Support, Grow Together"
            className="pillars-banner-img"
            loading="lazy"
          />
          <div className="pillars-banner-caption">
            <span>The Samsonstech Commitment</span>
            <p>From Day-One Architecture to Multi-Year Enterprise Scale</p>
          </div>
        </motion.div>

        <div className="pillars-grid">
          {PILLARS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon] || Rocket;
            return (
              <SpotlightCard key={pillar.id} className="pillar-card" delay={idx * 0.08}>
                <div className="pillar-top-row">
                  <div className="pillar-icon" aria-hidden="true">
                    <Icon size={23} />
                  </div>
                  <span className="pillar-metric">{pillar.metric}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
