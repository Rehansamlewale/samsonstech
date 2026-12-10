import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, Play, X } from 'lucide-react';
import logoImg from '../../images and video/Samsonstech_logo_only.png';
import { NAV_SERVICES } from '../data/landingData';

export default function Navbar({ onReplayIntro }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.002 });

  useEffect(() => {
    function onScroll() {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`tw-navbar ${scrolled ? 'is-scrolled' : ''}`}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />

      <div className="tw-container tw-nav-inner">
        <a href="#top" className="tw-brand" aria-label="Samsonstech Home">
          <span className="tw-brand-logo">
            <img src={logoImg} alt="Samsonstech logo" />
          </span>
          <span className="tw-brand-wordmark">
            <span className="word-samson">Samson</span>
            <span className="word-tech">stech</span>
          </span>
        </a>

        <nav className="tw-nav-links" aria-label="Main navigation">
          <a href="#pillars">Our Pillars</a>

          <div className="tw-nav-mega-trigger" onMouseEnter={() => setMegaOpen(true)}>
            <button
              type="button"
              className="tw-nav-btn"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((prev) => !prev)}
            >
              <span>Services</span>
              <ChevronDown size={15} className={megaOpen ? 'rot-180' : ''} />
            </button>
          </div>

          <a href="#process">How We Work</a>
          <a href="#why-us">Why Us</a>
          <a href="#industries">Industries</a>
          <a href="#guides">Guides</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="tw-nav-actions">
          <button
            type="button"
            className="tw-btn-ghost-sm"
            onClick={onReplayIntro}
            title="Replay splashscreen intro"
          >
            <Play size={14} />
            <span>Replay Intro</span>
          </button>

          <a href="#contact" className="tw-btn-cta-sm">
            <span>Get a Free Quote</span>
            <ArrowRight size={15} />
          </a>

          <a href="#contact" className="tw-mobile-header-cta">
            Quote
          </a>

          <button
            type="button"
            className="tw-menu-toggle"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            {drawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {megaOpen && (
          <motion.div
            className="tw-mega-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="tw-container tw-mega-grid">
              {NAV_SERVICES.map((srv) => (
                <a
                  key={srv.num}
                  href={srv.href}
                  className="tw-mega-item"
                  onClick={() => setMegaOpen(false)}
                >
                  <span className="tw-mega-num">{srv.num}</span>
                  <div>
                    <strong>{srv.title}</strong>
                    <small>{srv.desc}</small>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="tw-mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <a href="#pillars" onClick={() => setDrawerOpen(false)}>
              Our Pillars
            </a>
            <button
              type="button"
              className="tw-mobile-sub-toggle"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
            >
              <span>Services</span>
              <ChevronDown size={16} className={mobileServicesOpen ? 'rot-180' : ''} />
            </button>
            {mobileServicesOpen && (
              <div className="tw-mobile-sublist">
                {NAV_SERVICES.map((srv) => (
                  <a key={srv.num} href={srv.href} onClick={() => setDrawerOpen(false)}>
                    <span>{srv.num}</span> {srv.title}
                  </a>
                ))}
              </div>
            )}
            <a href="#process" onClick={() => setDrawerOpen(false)}>
              How We Work
            </a>
            <a href="#why-us" onClick={() => setDrawerOpen(false)}>
              Why Us
            </a>
            <a href="#industries" onClick={() => setDrawerOpen(false)}>
              Industries
            </a>
            <a href="#guides" onClick={() => setDrawerOpen(false)}>
              Buyer Guides
            </a>
            <a href="#faq" onClick={() => setDrawerOpen(false)}>
              FAQ
            </a>
            <a href="#contact" onClick={() => setDrawerOpen(false)}>
              Contact
            </a>

            <div className="tw-mobile-drawer-btns">
              <button
                type="button"
                className="tw-btn-ghost-sm"
                onClick={() => {
                  setDrawerOpen(false);
                  onReplayIntro();
                }}
              >
                <Play size={15} />
                <span>Replay Mobile Intro</span>
              </button>
              <a href="#contact" className="tw-btn-cta-sm" onClick={() => setDrawerOpen(false)}>
                <span>Get a Free Quote</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
