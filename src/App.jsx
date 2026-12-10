import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustStrip from './components/TrustStrip';
import PillarsSection from './components/PillarsSection';
import SolutionsSection from './components/SolutionsSection';
import ProcessSection from './components/ProcessSection';
import WordMarqueeSection from './components/WordMarqueeSection';
import WhyChooseSection from './components/WhyChooseSection';
import IndustriesSection from './components/IndustriesSection';
import TestimonialsSection from './components/TestimonialsSection';
import GuidesSection from './components/GuidesSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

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

      <Navbar onReplayIntro={handleReplayIntro} />

      <main>
        <HeroSection introDone={!showSplash} onReplayIntro={handleReplayIntro} />
        <TrustStrip />
        <PillarsSection />
        <SolutionsSection />
        <ProcessSection />
        <WordMarqueeSection />
        <WhyChooseSection />
        <IndustriesSection />
        <TestimonialsSection />
        <GuidesSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />
      <FloatingActions onReplayIntro={handleReplayIntro} />
    </MotionConfig>
  );
}
