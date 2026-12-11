import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  FolderGit2,
  Cpu,
  Award,
  Mail,
  Github,
  Linkedin,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { HeroIllustration } from '../components/Illustrations';
import { PROJECTS } from '../data/projects';

const QUICK_PAGES = [
  {
    to: '/projects',
    icon: FolderGit2,
    title: 'Projects & Docs',
    stat: `${PROJECTS.length} Builds`,
    desc: 'ML, Full-Stack & Systems projects with GitHub links, Live Demos & Interview Docs.',
  },
  {
    to: '/skills',
    icon: Cpu,
    title: 'Technical Skills',
    stat: '5 Core Domains',
    desc: 'Python, React, Node.js, MongoDB, Computer Vision, NLP & Cloud Deployment.',
  },
  {
    to: '/highlights',
    icon: Award,
    title: 'Highlights',
    stat: 'Hackathon & Paper',
    desc: 'Bitsine Hackathon 1st Prize & published ML research on habitable exoplanets.',
  },
  {
    to: '/contact',
    icon: Mail,
    title: 'Contact & Hire',
    stat: 'Open to Collabs',
    desc: 'Reach out directly via form, one-click email copy, GitHub, or LinkedIn.',
  },
];

export const HomePage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
    >
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-badge-row" style={{ display: 'flex', marginBottom: '1rem' }}>
                <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                  <Sparkles size={13} /> Full-Stack &amp; AI/ML Engineer
                </span>
              </div>

              <h1 className="hero-title">
                <span className="gradient-text">Rohan Kumar</span>
              </h1>

              <p className="hero-role">Designer &nbsp;|&nbsp; Developer &nbsp;|&nbsp; Programmer</p>

              <p className="hero-desc">
                Building intelligent full-stack systems, real-time computer vision tools, and
                scalable web architectures — documented end-to-end with tech-stack deep dives and
                engineering interview concepts.
              </p>

              <div className="hero-cta-row">
                <Link to="/projects" className="btn-neon">
                  <FolderGit2 size={18} />
                  <span>Explore Projects</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/projects/gesture-presentation-controller/docs" className="btn-glass">
                  <BookOpen size={17} />
                  <span>Read Project Docs</span>
                </Link>
                <Link to="/contact" className="btn-glass">
                  <Mail size={17} />
                  <span>Contact Me</span>
                </Link>
              </div>

              <div className="hero-socials" aria-label="Social profiles">
                <a
                  href="https://github.com/Rohan00kumar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Github size={19} />
                </a>
                <a
                  href="https://www.linkedin.com/in/rohan-kumar-a86218227/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={19} />
                </a>
                <a
                  href="mailto:rohankumar.ac.in@gmail.com"
                  className="social-pill"
                  aria-label="Email"
                  title="rohankumar.ac.in@gmail.com"
                >
                  <Mail size={19} />
                </a>
              </div>
            </div>

            <div>
              <HeroIllustration />
            </div>
          </div>

          <div className="hero-stats-grid">
            {QUICK_PAGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.12 + idx * 0.06 }}
                >
                  <Link
                    to={item.to}
                    className="glass-card glass-card-interactive quick-nav-card"
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <div className="quick-nav-icon" style={{ marginBottom: 0 }}>
                          <Icon size={20} />
                        </div>
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-accent-primary)' }}>
                          {item.stat}
                        </span>
                      </div>
                      <h2 style={{ fontSize: '1.12rem', marginBottom: '0.4rem' }}>{item.title}</h2>
                      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--color-muted)' }}>
                        {item.desc}
                      </p>
                    </div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginTop: '1rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-accent-primary)' }}>
                      <span>Open page</span>
                      <ArrowRight size={14} />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
