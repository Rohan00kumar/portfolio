import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  Copy,
  Check,
  Github,
  Linkedin,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { ContactIllustration } from '../components/Illustrations';

const EMAIL_ADDRESS = 'rohankumar.ac.in@gmail.com';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{ type: 'idle' | 'sending' | 'success' | 'error'; text: string }>({
    type: 'idle',
    text: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(EMAIL_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    setStatus({ type: 'sending', text: 'Sending your message...' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || 'Portfolio Inquiry',
          message: message.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setStatus({
          type: 'success',
          text: data.message || 'Message received! Thank you for reaching out.',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        throw new Error(data.error || 'Endpoint unavailable');
      }
    } catch {
      // Graceful fallback for local static dev without Vercel API server
      const mailtoHref = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
        subject.trim() || `Portfolio Inquiry from ${name.trim()}`
      )}&body=${encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`)}`;
      setStatus({
        type: 'success',
        text: 'Ready to send via your email client — opening mailto fallback or email directly below.',
      });
      window.location.href = mailtoHref;
    }
  };

  return (
    <motion.section
      className="container"
      style={{ paddingTop: '1.5rem' }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
    >
      <div className="section-header">
        <span className="section-eyebrow">
          <Mail size={14} /> Get In Touch
        </span>
        <h1 className="section-title">
          <span className="gradient-text">Contact Rohan</span>
        </h1>
        <p className="section-subtitle">
          Open to software engineering roles, full-stack collaborations, AI/ML builds, and technical
          discussions.
        </p>
      </div>

      <div className="contact-grid">
        {/* Left Info Panel */}
        <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <ContactIllustration />

          <div style={{ textAlign: 'center' }}>
            <span className="tech-pill" style={{ borderColor: 'rgba(0, 224, 168, 0.35)', color: 'var(--color-success)' }}>
              <Sparkles size={13} /> Available for Opportunities
            </span>
          </div>

          <div style={{ padding: '1rem', borderRadius: 12, border: 'var(--glass-border)', background: 'var(--chip-bg)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-muted)', marginBottom: '0.25rem' }}>
              Direct Email
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                style={{ color: 'var(--color-accent-primary)', fontWeight: 600, textDecoration: 'none', wordBreak: 'break-all' }}
              >
                {EMAIL_ADDRESS}
              </a>
              <button
                type="button"
                className="btn-glass"
                style={{ padding: '0.35rem 0.7rem', fontSize: '0.8rem' }}
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <a
              href="https://github.com/Rohan00kumar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
              style={{ justifyContent: 'center' }}
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/rohan-kumar-a86218227/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
              style={{ justifyContent: 'center' }}
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right Form Panel */}
        <form className="glass-card" style={{ padding: '1.75rem' }} onSubmit={handleSubmit} noValidate>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>Send a Message</h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
            Fill out the form below — backed by Vercel Serverless <code>/api/contact</code>.
          </p>

          <div className="form-field">
            <label htmlFor="contact-name" className="form-label">Your Name</label>
            <input
              id="contact-name"
              type="text"
              className="form-input"
              placeholder="Alex Mercer"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-email" className="form-label">Email Address</label>
            <input
              id="contact-email"
              type="email"
              className="form-input"
              placeholder="alex@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-subject" className="form-label">Subject</label>
            <input
              id="contact-subject"
              type="text"
              className="form-input"
              placeholder="Project collaboration / SWE role"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-message" className="form-label">Message</label>
            <textarea
              id="contact-message"
              rows={5}
              className="form-textarea"
              placeholder="Tell me about your project or opportunity..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          {status.type !== 'idle' && (
            <div
              role="status"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 0.9rem',
                borderRadius: 10,
                marginBottom: '1rem',
                fontSize: '0.9rem',
                background:
                  status.type === 'error'
                    ? 'rgba(255, 107, 138, 0.12)'
                    : 'rgba(0, 224, 168, 0.12)',
                border:
                  status.type === 'error'
                    ? '1px solid rgba(255, 107, 138, 0.35)'
                    : '1px solid rgba(0, 224, 168, 0.35)',
                color: status.type === 'error' ? 'var(--color-error)' : 'var(--color-success)',
              }}
            >
              {status.type === 'error' ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />}
              <span>{status.text}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn-neon"
            style={{ width: '100%' }}
            disabled={status.type === 'sending'}
          >
            <Send size={16} />
            <span>{status.type === 'sending' ? 'Sending...' : 'Send Message'}</span>
          </button>
        </form>
      </div>
    </motion.section>
  );
};
