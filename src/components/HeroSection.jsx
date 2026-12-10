import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Play, TrendingUp, Zap } from 'lucide-react';
import logoImg from '../../images and video/Samsonstech_logo_only.png';
import ParticleField from './ParticleField';

export default function HeroSection({ introDone, onReplayIntro }) {
  const heroRef = useRef(null);
  const spotRef = useRef(null);
  const rafRef = useRef(0);

  function handlePointerMove(e) {
    const hero = heroRef.current;
    const spot = spotRef.current;
    if (!hero || !spot || rafRef.current) return;

    const clientX = e.clientX;
    const clientY = e.clientY;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = hero.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      spot.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
    });
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.07, delayChildren: introDone ? 0.02 : 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="top" ref={heroRef} className="twh-hero" onMouseMove={handlePointerMove}>
      <div className="twh-bg" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="twh-grid-bg" aria-hidden="true" />
      <ParticleField />
      <div ref={spotRef} className="twh-spot" aria-hidden="true" />
      <div className="twh-fade" aria-hidden="true" />

      <div className="twh-wrap">
        <div className="twh-top">
          <p className="twh-eyebrow">
            <span className="twh-dot" aria-hidden="true" />
            <span>Samsonstech &middot; Custom Software Engineering &middot; Global Delivery</span>
          </p>
          <div className="twh-top-links">
            <span className="twh-lifetime-tag">Together for a Lifetime &infin;</span>
            <button type="button" className="twh-replay-link" onClick={onReplayIntro}>
              <Play size={12} /> Replay Intro
            </button>
          </div>
        </div>

        <div className="twh-grid">
          <motion.div
            className="twh-copy"
            variants={containerVariants}
            initial="hidden"
            animate={introDone ? 'visible' : 'hidden'}
          >
            <motion.h1 variants={itemVariants} className="twh-title">
              Custom Software
              <span>Built to Scale</span>
              Your Business.
            </motion.h1>

            <motion.p variants={itemVariants} className="twh-lead">
              Web platforms, enterprise ERP/CRM systems, mobile apps, and AI workflows engineered
              around your exact operations &mdash; with 100% source-code ownership and our{' '}
              <strong>Together for a Lifetime</strong> support commitment.
            </motion.p>

            <motion.div variants={itemVariants} className="twh-btns">
              <a href="#contact" className="twh-btn is-primary">
                <span>Get a Free Quote</span>
                <span className="twh-arr">
                  <ArrowRight size={14} />
                </span>
              </a>

              <a href="#solutions" className="twh-btn is-ghost">
                <span>Explore Solutions</span>
              </a>

              <a href="#pillars" className="twh-work">
                <span>Our 4 Pillars &rarr;</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="twh-visual"
            initial={{ opacity: 0, y: 16 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="twh-browser">
              <div className="twh-bar">
                <i />
                <i />
                <i />
                <span>app.samsonstech.com/custom-erp</span>
              </div>
              <div className="twh-view">
                <div className="twh-track">
                  {[0, 1].map((loopIdx) => (
                    <div key={loopIdx} className="twh-page">
                      <div className="twh-p-nav">
                        <b />
                        <i />
                      </div>
                      <div className="twh-p-hero">
                        <div>
                          <i />
                          <i />
                          <i />
                          <em />
                        </div>
                        <div className="twh-p-logo-box">
                          <img src={logoImg} alt="Samsonstech Platform Preview" />
                        </div>
                      </div>
                      <div className="twh-p-cards">
                        <div className="twh-mini-stat">
                          <small>Uptime SLA</small>
                          <strong>99.98%</strong>
                        </div>
                        <div className="twh-mini-stat">
                          <small>Ownership</small>
                          <strong>100% IP</strong>
                        </div>
                        <div className="twh-mini-stat">
                          <small>Support</small>
                          <strong>Lifetime &infin;</strong>
                        </div>
                      </div>
                      <div className="twh-p-lines">
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="twh-mobile-bento">
              <div className="twh-card twh-serp">
                <div className="twh-card-h">
                  <Zap size={14} />
                  <span>System Performance SLA</span>
                </div>
                <div className="twh-serp-list">
                  <div className="twh-row r-a">
                    <b>#2</b>
                    <i />
                  </div>
                  <div className="twh-row r-b">
                    <b>#3</b>
                    <i />
                  </div>
                  <div className="twh-row is-you">
                    <b>#1</b>
                    <span>Samsonstech Core &middot; 99.98%</span>
                  </div>
                </div>
              </div>

              <div className="twh-card twh-chart">
                <div className="twh-card-h">
                  <TrendingUp size={14} />
                  <span>Operational Efficiency</span>
                </div>
                <svg className="twh-plot" viewBox="0 0 220 70" fill="none">
                  <defs>
                    <linearGradient id="twhArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00c6ff" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#0066ff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    className="ar"
                    d="M0 62 C35 58, 60 44, 95 40 C130 36, 155 20, 212 8 L212 70 L0 70 Z"
                  />
                  <path className="ln" d="M0 62 C35 58, 60 44, 95 40 C130 36, 155 20, 212 8" />
                  <circle className="pt" cx="212" cy="8" r="4.5" />
                </svg>
                <span className="twh-trend">+340% Faster Workflows</span>
              </div>

              <div className="twh-card twh-toast">
                <span className="twh-tick">
                  <Check size={15} />
                </span>
                <div>
                  <strong>Sprint #12 Deployed</strong>
                  <small>Custom ERP &amp; API live in prod</small>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
