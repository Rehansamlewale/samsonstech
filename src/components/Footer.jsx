import React from 'react';
import logoImg from '../../images and video/Samsonstech_logo_only.png';

export default function Footer({ onReplayIntro }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#top" className="brand-link">
            <span className="brand-logo-wrap">
              <img src={logoImg} alt="Samsonstech emblem" className="brand-logo-img" />
            </span>
            <span className="brand-wordmark">
              <span className="word-samson">Samson</span>
              <span className="word-tech">stech</span>
            </span>
          </a>
          <p className="footer-tagline">
            Custom-built software solutions engineered with clarity, speed, and reliability &mdash;{' '}
            <strong>Together for a Lifetime &infin;</strong>.
          </p>
        </div>

        <div className="footer-links-col">
          <h5>Navigation</h5>
          <a href="#pillars">Our Pillars</a>
          <a href="#solutions">Custom Solutions</a>
          <a href="#process">Engineering Process</a>
          <a href="#industries">Industries</a>
        </div>

        <div className="footer-links-col">
          <h5>Capabilities</h5>
          <a href="#solutions">Web &amp; SaaS Platforms</a>
          <a href="#solutions">Enterprise ERP / CRM</a>
          <a href="#solutions">Mobile Apps</a>
          <a href="#solutions">AI &amp; Cloud DevOps</a>
        </div>

        <div className="footer-links-col">
          <h5>Experience</h5>
          <button type="button" className="footer-action-link" onClick={onReplayIntro}>
            Replay Splashscreen Intro
          </button>
          <a href="#contact">Schedule Consultation</a>
          <a href="mailto:hello@samsonstech.com">hello@samsonstech.com</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; {year} Samsonstech. All rights reserved.</span>
        <span>Custom IT Software Engineering &bull; Together for a Lifetime</span>
      </div>
    </footer>
  );
}
