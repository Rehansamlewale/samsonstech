import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Volume2, VolumeX } from 'lucide-react';
import mobileSplashVideo from '../../images and video/Samsonstech-mobileview-splashscreen.mp4';
import webSplashVideo from '../../images and video/Samsonstech-webview-splashscreen.mp4';
import logoPoster from '../../images and video/Samsonstech_logo_only.png';

function detectMobileViewport() {
  if (typeof window === 'undefined') return false;
  const w = window.innerWidth;
  const h = window.innerHeight;
  return w <= 767 || (h > w && w <= 1024);
}

export default function SplashScreen({ visible, onComplete }) {
  const videoRef = useRef(null);
  const [isMobile, setIsMobile] = useState(detectMobileViewport);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const activeSource = isMobile ? mobileSplashVideo : webSplashVideo;

  useEffect(() => {
    function handleResize() {
      setIsMobile(detectMobileViewport());
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;

    document.body.classList.add('splash-active');
    setProgress(0);

    const video = videoRef.current;
    let fallbackTimer = setTimeout(onComplete, 11500);

    if (video) {
      video.currentTime = 0;
      video.muted = isMuted;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          clearTimeout(fallbackTimer);
          fallbackTimer = setTimeout(onComplete, 2200);
        });
      }
    }

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        onComplete();
      }
    }

    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(fallbackTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('splash-active');
    };
  }, [visible, activeSource, onComplete]);

  function toggleSound() {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    }
  }

  function handleTimeUpdate() {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress(Math.min(100, (video.currentTime / video.duration) * 100));
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="splash-overlay"
          role="dialog"
          aria-label="Samsonstech Intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="splash-media-shell">
            <video
              key={activeSource}
              ref={videoRef}
              className="splash-video"
              src={activeSource}
              poster={logoPoster}
              autoPlay
              muted={isMuted}
              playsInline
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => {
                setProgress(100);
                setTimeout(onComplete, 260);
              }}
              onError={() => setTimeout(onComplete, 500)}
            />
            <div className="splash-vignette" aria-hidden="true" />
          </div>

          <motion.div
            className="splash-controls"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="splash-status">
              <span className="splash-pulse" />
              <span>
                {isMobile ? 'Mobile Intro • Portrait Edition' : 'Web Intro • Widescreen Edition'}
              </span>
            </div>

            <div className="splash-actions">
              <button
                type="button"
                className="splash-btn splash-btn-ghost"
                onClick={toggleSound}
                aria-label="Toggle intro sound"
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
              </button>

              <button
                type="button"
                className="splash-btn splash-btn-primary"
                onClick={onComplete}
              >
                <span>Skip Intro</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>

          <div className="splash-progress-track" aria-hidden="true">
            <div className="splash-progress-bar" style={{ width: `${progress.toFixed(1)}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
