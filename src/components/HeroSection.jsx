import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, ShieldCheck, Terminal } from 'lucide-react';
import logoImg from '../../images and video/Samsonstech_logo_only.png';
import { BLUEPRINT_MODULES } from '../data/landingData';

function AnimatedCounter({ target, suffix = '' }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(Number(start.toFixed(target % 1 === 0 ? 0 : 2)));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <>
      {target % 1 === 0 ? Math.round(val) : val.toFixed(2)}
      {suffix}
    </>
  );
}

export default function HeroSection({ introDone }) {
  const [activeModIdx, setActiveModIdx] = useState(0);
  const activeMod = BLUEPRINT_MODULES[activeModIdx];

  useEffect(() => {
    const id = setInterval(() => {
      setActiveModIdx((prev) => (prev + 1) % BLUEPRINT_MODULES.length);
    }, 5200);
    return () => clearInterval(id);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: introDone ? 0.05 : 0.25 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="hero-section">
      <div className="hero-horizon-arc" aria-hidden="true" />

      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate={introDone ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="eyebrow-pill">
            <span className="eyebrow-dot" />
            <span>Custom IT Software Engineering &bull; Global Delivery</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-title">
            Software Engineered for <span className="text-gradient">Your Business</span>, Not
            Everyone Else&rsquo;s.
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-subtitle">
            At <strong>Samsonstech</strong>, we architect and ship bespoke web platforms, mobile
            apps, enterprise ERP/CRM systems, cloud infrastructures, and private AI workflows
            tailored around your exact operations &mdash; backed by our promise:{' '}
            <em>Together for a Lifetime</em>.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-cta-row">
            <motion.a
              href="#contact"
              className="btn btn-primary btn-lg"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Request Custom Proposal</span>
              <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#solutions"
              className="btn btn-outline btn-lg"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Solutions
            </motion.a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-metrics">
            <div className="metric-item">
              <span className="metric-value">
                {introDone ? <AnimatedCounter target={100} suffix="%" /> : '100%'}
              </span>
              <span className="metric-label">Bespoke Code &amp; IP Ownership</span>
            </div>
            <div className="metric-divider" aria-hidden="true" />
            <div className="metric-item">
              <span className="metric-value">
                {introDone ? <AnimatedCounter target={99.98} suffix="%" /> : '99.98%'}
              </span>
              <span className="metric-label">Production Uptime SLA</span>
            </div>
            <div className="metric-divider" aria-hidden="true" />
            <div className="metric-item">
              <span className="metric-value">&infin;</span>
              <span className="metric-label">Lifetime Support &amp; Scaling</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={introDone ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 24 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-brand-frame">
            <div className="frame-orbit-ring" aria-hidden="true" />
            <div className="frame-orbit-ring frame-orbit-ring-inner" aria-hidden="true" />

            <img
              src={logoImg}
              alt="Samsonstech Global Custom Software Emblem"
              className="hero-brand-image"
            />

            <motion.div
              className="floating-badge floating-badge-top"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="badge-icon">
                <Code2 size={16} />
              </span>
              <div>
                <strong>Full-Cycle Engineering</strong>
                <small>Architecture &bull; Dev &bull; Cloud</small>
              </div>
            </motion.div>

            <motion.div
              className="floating-badge floating-badge-bottom"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="badge-dot-live" />
              <div>
                <strong>Together for a Lifetime</strong>
                <small>Dedicated Partnership &amp; 24/7 Care</small>
              </div>
            </motion.div>
          </div>

          {/* Interactive Live Architecture Blueprint Console */}
          <div className="blueprint-console">
            <div className="console-header">
              <div className="console-title">
                <Terminal size={14} />
                <span>Samsonstech Architecture Blueprint</span>
              </div>
              <div className="console-tabs">
                {BLUEPRINT_MODULES.map((mod, idx) => (
                  <button
                    key={mod.id}
                    type="button"
                    className={`console-tab ${idx === activeModIdx ? 'active' : ''}`}
                    onClick={() => setActiveModIdx(idx)}
                  >
                    {mod.id.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMod.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="console-body"
              >
                <div className="console-meta">
                  <span>
                    <Cpu size={13} /> {activeMod.name}
                  </span>
                  <span className="console-pill">
                    <ShieldCheck size={13} /> {activeMod.latency} &bull; {activeMod.status}
                  </span>
                </div>
                <pre className="console-code">
                  <code>{activeMod.code.join('\n')}</code>
                </pre>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="capability-strip">
          {[
            ['01', 'Custom Web & SaaS Platforms'],
            ['02', 'Enterprise ERP & CRM Systems'],
            ['03', 'iOS & Android Mobile Apps'],
            ['04', 'Cloud, APIs & AI Automation'],
          ].map(([tag, text]) => (
            <div key={tag} className="capability-item">
              <span className="cap-tag">{tag}</span>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
