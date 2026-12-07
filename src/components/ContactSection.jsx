import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';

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
      text: `Thank you, ${name.trim()}! Your ${service} inquiry has been logged. Our solution architects will reach out to ${email.trim()} within 24 hours.`,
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
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">Let&rsquo;s Build Together</span>
            <h2 className="section-title">
              Ready to Build Your <span className="text-gradient">Custom Software?</span>
            </h2>
            <p className="section-desc">
              Share your vision, challenges, or existing system bottlenecks. Our solution architects
              will prepare a tailored technical roadmap, timeline estimate, and clear budget
              breakdown within 24 hours.
            </p>

            <div className="contact-cards">
              <div className="contact-mini-card">
                <span className="mini-label">Direct Engineering Desk</span>
                <a href="mailto:hello@samsonstech.com" className="mini-value">
                  hello@samsonstech.com
                </a>
              </div>
              <div className="contact-mini-card">
                <span className="mini-label">Response SLA</span>
                <span className="mini-value">Under 24 Business Hours</span>
              </div>
              <div className="contact-mini-card">
                <span className="mini-label">Engagement Models</span>
                <span className="mini-value">Fixed-Scope &bull; Dedicated Pod &bull; Retainer</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <form className="project-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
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
                <div className="form-group">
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

              <div className="form-row">
                <div className="form-group">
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
                <div className="form-group">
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

              <div className="form-group">
                <label>Estimated Project Scope</label>
                <div className="scope-chips" role="radiogroup" aria-label="Estimated Project Scope">
                  {SCOPES.map((scope) => {
                    const active = formState.scope === scope;
                    return (
                      <button
                        key={scope}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`chip-btn ${active ? 'active' : ''}`}
                        onClick={() => setFormState((prev) => ({ ...prev, scope }))}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-group">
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
                className="btn btn-primary btn-lg btn-full"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
              >
                <span>Request Free Architecture Consultation</span>
                <Send size={17} />
              </motion.button>

              <AnimatePresence>
                {feedback.text && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`form-feedback ${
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
