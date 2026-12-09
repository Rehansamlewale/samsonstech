import React from 'react';
import { MARQUEE_WORDS } from '../data/landingData';

export default function WordMarqueeSection() {
  const repeated = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <section className="tw-premium-word-marquee" aria-label="Samsonstech core highlights">
      <div className="tw-pwm-shell">
        <div className="tw-pwm-track">
          {repeated.map((word, idx) => (
            <span key={`${word}-${idx}`} className="tw-pwm-item">
              <span className="tw-pwm-word">{word}</span>
              <span className="tw-pwm-sep" aria-hidden="true">
                &bull;
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
