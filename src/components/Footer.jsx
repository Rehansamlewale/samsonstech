import React from 'react';
import logoImg from '../../images and video/Samsonstech_logo_only.png';

export default function Footer({ onReplayIntro }) {
  const year = new Date().getFullYear();

  return (
    <footer className="tw-footer">
      <div className="tw-container tw-footer-grid">
        <div className="tw-footer-brand">
          <a href="#top" className="tw-brand">
            <span className="tw-brand-logo">
              <img src={logoImg} alt="Samsonstech emblem" />
            </span>
            <span className="tw-brand-wordmark">
              <span className="word-samson">Samson</span>
              <span className="word-tech">stech</span>
            </span>
          </a>
          <p>
            Custom-built software solutions engineered with clarity, speed, and reliability &mdash;{' '}
            <strong>Together for a Lifetime &infin;</strong>.
          </p>
          <div className="tw-footer-socials" aria-label="Samsonstech social and authority channels">
            <a href="#contact" aria-label="Samsonstech LinkedIn">LinkedIn</a>
            <a href="#contact" aria-label="Samsonstech YouTube">YouTube</a>
            <a href="#contact" aria-label="Samsonstech GitHub">GitHub</a>
            <a href="#contact" aria-label="Samsonstech Instagram">Instagram</a>
          </div>
        </div>

        <div className="tw-footer-col">
          <h5>Navigation</h5>
          <a href="#pillars">Our Pillars</a>
          <a href="#solutions">Services Matrix</a>
          <a href="#process">How We Work</a>
          <a href="#guides">Buyer Guides</a>
        </div>

        <div className="tw-footer-col">
          <h5>Solutions</h5>
          <a href="#solutions">Web &amp; SaaS Platforms</a>
          <a href="#solutions">Enterprise ERP / CRM</a>
          <a href="#solutions">Mobile Apps</a>
          <a href="#solutions">AI &amp; Cloud DevOps</a>
        </div>

        <div className="tw-footer-col">
          <h5>Connect</h5>
          <button type="button" onClick={onReplayIntro}>
            Replay Splashscreen Intro
          </button>
          <a href="#faq">Questions Answered</a>
          <a href="#contact">Get a Free Quote</a>
          <a href="mailto:info@samsonstech.com">info@samsonstech.com</a>
        </div>
      </div>

      <div className="tw-container tw-footer-bottom">
        <span>Samsonstech &copy; {year} &mdash; All Rights Reserved</span>
        <span>Custom Software Engineering &bull; Together for a Lifetime</span>
      </div>
    </footer>
  );
}
