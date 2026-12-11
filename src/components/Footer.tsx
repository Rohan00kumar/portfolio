import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ fontFamily: 'var(--font-family-display)', fontSize: '1.05rem' }}>
            Rohan Kumar
          </strong>
          <p style={{ margin: '0.2rem 0 0', color: 'var(--color-muted)', fontSize: '0.88rem' }}>
            © {new Date().getFullYear()} Rohan Kumar. Built with React, TypeScript &amp; Framer Motion.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.9rem' }}>
          <Link to="/projects" style={{ color: 'var(--color-muted)', textDecoration: 'none' }}>Projects</Link>
          <Link to="/skills" style={{ color: 'var(--color-muted)', textDecoration: 'none' }}>Skills</Link>
          <Link to="/highlights" style={{ color: 'var(--color-muted)', textDecoration: 'none' }}>Highlights</Link>
          <Link to="/contact" style={{ color: 'var(--color-muted)', textDecoration: 'none' }}>Contact</Link>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <a
            href="https://github.com/Rohan00kumar"
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/rohan-kumar-a86218227/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:rohankumar.ac.in@gmail.com"
            className="social-pill"
            aria-label="Email"
            title="Email Rohan"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};
