import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Send } from 'lucide-react';

const SCOPES = ['MVP / Launch', 'Growth Platform', 'Enterprise Suite', 'Ongoing Partner'];

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    service: 'Custom Web / SaaS Platform',
    scope: 'MVP / Launch',
    message: '',
  });
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const { name, email, message, service } = formState;
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!name.trim() || !validEmail || !message.trim()) {
      setFeedback({
        type: 'error',
        text: 'Please provide your full name, a valid work email, and brief project details.',
      });
      return;
    }

    setFeedback({
      type: 'success',
      text: `Thank you, ${name.trim()}! Your ${service} inquiry has been logged. Our solution architects will reply to ${email.trim()} within 24 hours.`,
    });

    setFormState({
      name: '',
      company: '',
      email: '',
      service: 'Custom Web / SaaS Platform',
      scope: 'MVP / Launch',
      message: '',
    });
  }

  return (
    <section id="contact" className="twcf-root">
      {/* Top CTA Banner echoing TechWebbed "HAVE A PROJECT IN MIND?" */}
      <div className="tw-container twcf-cta">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="tw-eyebrow-dark">LET&rsquo;S BUILD TOGETHER</span>
          <h2 className="twcf-cta-title">HAVE A PROJECT IN MIND?</h2>
          <p className="twcf-cta-sub">
            Get a written technical blueprint, timeline, and custom software estimate within 24
            hours.
          </p>
        </motion.div>

        <div className="twcf-cta-actions">
          <a href="mailto:hello@samsonstech.com" className="twh-btn is-primary">
            <span>hello@samsonstech.com</span>
            <span className="twh-arr">
              <ArrowRight size={14} />
            </span>
          </a>
        </div>
      </div>

      {/* Consultation Form + Direct Channels */}
      <div className="tw-container twcf-form-section">
        <div className="twcf-grid">
          <div className="twcf-info">
            <h3>Start With a Clear Plan From Day One.</h3>
            <p>
              Tell us what you want to build or modernize. No pushy sales scripts &mdash; you speak
              directly with a senior software architect.
            </p>

            <div className="twcf-info-cards">
              <div className="twcf-mini">
                <span>Response SLA</span>
                <strong>Under 24 Business Hours</strong>
              </div>
              <div className="twcf-mini">
                <span>Source Code &amp; IP</span>
                <strong>100% Client Ownership</strong>
              </div>
              <div className="twcf-mini">
                <span>Post-Launch Care</span>
                <strong>Together for a Lifetime &infin;</strong>
              </div>
            </div>
          </div>

          <form className="twcf-form" onSubmit={handleSubmit} noValidate>
            <div className="twcf-row">
              <div className="twcf-field">
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="e.g. Alex Morgan"
                  value={formState.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="twcf-field">
                <label htmlFor="company">Company Name</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="e.g. Apex Logistics Ltd."
                  value={formState.company}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="twcf-row">
              <div className="twcf-field">
                <label htmlFor="email">Work Email *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="alex@company.com"
                  value={formState.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="twcf-field">
                <label htmlFor="service">Software Solution Needed</label>
                <select
                  id="service"
                  name="service"
                  value={formState.service}
                  onChange={handleChange}
                >
                  <option value="Custom Web / SaaS Platform">Custom Web / SaaS Platform</option>
                  <option value="Enterprise ERP / CRM System">Enterprise ERP / CRM System</option>
                  <option value="Mobile App (iOS & Android)">Mobile App (iOS &amp; Android)</option>
                  <option value="AI & Workflow Automation">AI &amp; Workflow Automation</option>
                  <option value="Cloud, API & Modernization">Cloud, API &amp; Modernization</option>
                  <option value="Dedicated Engineering Team">Dedicated Engineering Team</option>
                </select>
              </div>
            </div>

            <div className="twcf-field">
              <label>Estimated Project Scope</label>
              <div className="twcf-chips" role="radiogroup" aria-label="Estimated Project Scope">
                {SCOPES.map((scope) => {
                  const active = formState.scope === scope;
                  return (
                    <button
                      key={scope}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`twcf-chip ${active ? 'active' : ''}`}
                      onClick={() => setFormState((prev) => ({ ...prev, scope }))}
                    >
                      {scope}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="twcf-field">
              <label htmlFor="message">Project Details *</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us what you want to build, key workflows, or problems you want to solve..."
                value={formState.message}
                onChange={handleChange}
                required
              />
            </div>

            <motion.button
              type="submit"
              className="twh-btn is-primary twcf-submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
            >
              <span>Request Free Architecture Consultation</span>
              <Send size={16} />
            </motion.button>

            <AnimatePresence>
              {feedback.text && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`twcf-feedback ${
                    feedback.type === 'success' ? 'is-success' : 'is-error'
                  }`}
                  aria-live="polite"
                >
                  {feedback.type === 'success' && <CheckCircle2 size={16} />}
                  <span>{feedback.text}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
