import React from 'react';
import { MessageSquare, Play } from 'lucide-react';

export default function FloatingActions({ onReplayIntro }) {
  return (
    <div className="tw-contact-float" aria-label="Quick actions">
      <a href="#contact" className="tw-float-btn tw-float-primary">
        <MessageSquare size={18} />
        <span>Get Free Quote</span>
      </a>
      <button type="button" className="tw-float-btn tw-float-dark" onClick={onReplayIntro}>
        <Play size={17} />
        <span>Replay Intro</span>
      </button>
    </div>
  );
}
