import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Play, Menu, X } from 'lucide-react';
import logoImg from '../../images and video/Samsonstech_logo_only.png';

const NAV_LINKS = [
  { href: '#pillars', label: 'Our Pillars' },
  { href: '#solutions', label: 'Solutions' },
  { href: '#process', label: 'Process' },
  { href: '#industries', label: 'Industries' },
  { href: '#tech-stack', label: 'Tech Stack' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ onReplayIntro }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />

      <div className="container navbar-inner">
        <a href="#top" className="brand-link" aria-label="Samsonstech Home">
          <span className="brand-logo-wrap">
            <img src={logoImg} alt="Samsonstech emblem" className="brand-logo-img" />
          </span>
          <span className="brand-wordmark">
            <span className="word-samson">Samson</span>
            <span className="word-tech">stech</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onReplayIntro}
            title="Replay splashscreen intro"
          >
            <Play size={15} />
            <span>Replay Intro</span>
          </button>
          <a href="#contact" className="btn btn-primary btn-sm">
            Start a Project
          </a>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            {drawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setDrawerOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="mobile-drawer-actions">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setDrawerOpen(false);
                  onReplayIntro();
                }}
              >
                <Play size={16} />
                <span>Replay Intro</span>
              </button>
              <a
                href="#contact"
                className="btn btn-primary"
                onClick={() => setDrawerOpen(false)}
              >
                Book Free Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
