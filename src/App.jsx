import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ParticleField from './components/ParticleField';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PillarsSection from './components/PillarsSection';
import SolutionsSection from './components/SolutionsSection';
import ProcessSection from './components/ProcessSection';
import IndustriesSection from './components/IndustriesSection';
import TechStackSection from './components/TechStackSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowSplash(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SplashScreen visible={showSplash} onComplete={handleSplashComplete} />

      <ParticleField />
      <div className="ambient-glow ambient-glow-top" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-mid" aria-hidden="true" />

      <Navbar onReplayIntro={handleReplayIntro} />

      <main id="top">
        <HeroSection introDone={!showSplash} />
        <PillarsSection />
        <SolutionsSection />
        <ProcessSection />
        <IndustriesSection />
        <TechStackSection />
        <ContactSection />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />
    </MotionConfig>
  );
}
