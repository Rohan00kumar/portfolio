import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, BookOpen, Terminal, Copy, Check, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface LiveDemoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const LiveDemoModal: React.FC<LiveDemoModalProps> = ({ project, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const handleCopyCommands = () => {
    if (!project) return;
    navigator.clipboard?.writeText(project.setupCommands.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <motion.div
            className="glass-card modal-panel"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
              <div>
                <span className="section-eyebrow" style={{ marginBottom: '0.5rem' }}>
                  <Sparkles size={13} /> Interactive Demo Preview
                </span>
                <h2 id="demo-modal-title" style={{ fontSize: '1.45rem' }}>
                  {project.title}
                </h2>
                <p style={{ color: 'var(--color-muted)', margin: '0.3rem 0 0', fontSize: '0.94rem' }}>
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={onClose}
                aria-label="Close live preview"
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ marginTop: '1.25rem' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.6rem', color: 'var(--color-accent-primary)' }}>
                Key Demo Capabilities
              </h3>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--color-text)', display: 'grid', gap: '0.45rem', fontSize: '0.93rem' }}>
                {project.demoHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.92rem', fontWeight: 600 }}>
                  <Terminal size={15} color="var(--color-accent-primary)" /> Run Locally
                </span>
                <button type="button" className="btn-glass" style={{ padding: '0.32rem 0.7rem', fontSize: '0.8rem' }} onClick={handleCopyCommands}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="code-block" style={{ margin: 0 }}>
                {project.setupCommands.join('\n')}
              </pre>
            </div>

            <p style={{ marginTop: '1rem', fontSize: '0.83rem', color: 'var(--color-muted)' }}>
              Tip: Once deployed externally, set <code>liveUrl</code> for <code>{project.slug}</code> in{' '}
              <code>src/data/projects.ts</code> to redirect the Live button directly.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.25rem' }}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
              >
                <Github size={16} />
                <span>Open GitHub Repo</span>
              </a>
              <Link
                to={`/projects/${project.slug}/docs`}
                className="btn-neon"
                onClick={onClose}
              >
                <BookOpen size={16} />
                <span>Read Docs &amp; Interview Concepts</span>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
