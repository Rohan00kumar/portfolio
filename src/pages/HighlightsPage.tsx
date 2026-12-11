import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Trophy, FileText, Sparkles, BookOpen, CheckCircle2 } from 'lucide-react';
import { HIGHLIGHTS, type HighlightItem } from '../data/highlights';

const HighlightIcon: React.FC<{ kind: HighlightItem['kind'] }> = ({ kind }) => {
  if (kind === 'award') return <Trophy size={22} color="var(--color-accent-primary)" />;
  if (kind === 'research') return <FileText size={22} color="var(--color-accent-secondary)" />;
  return <Sparkles size={22} color="var(--color-success)" />;
};

export const HighlightsPage: React.FC = () => {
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
          <Award size={14} /> Milestones &amp; Recognition
        </span>
        <h1 className="section-title">
          <span className="gradient-text">Highlights &amp; Achievements</span>
        </h1>
        <p className="section-subtitle">
          Hackathon wins, published machine learning research, and cross-domain engineering milestones.
        </p>
      </div>

      <div className="timeline-stack">
        {HIGHLIGHTS.map((item, idx) => (
          <motion.article
            key={item.id}
            className="glass-card glass-card-interactive timeline-item"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
          >
            <div className="timeline-dot" aria-hidden="true" />

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div className="skill-group-icon" style={{ width: 42, height: 42 }}>
                  <HighlightIcon kind={item.kind} />
                </div>
                <div>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-accent-primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {item.badge}
                  </span>
                  <h2 style={{ fontSize: '1.28rem', marginTop: '0.1rem' }}>{item.title}</h2>
                </div>
              </div>
              <span className="tech-pill">{item.organization}</span>
            </div>

            <p style={{ color: 'var(--color-muted)', marginBottom: '1rem', fontSize: '0.96rem' }}>
              {item.description}
            </p>

            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1rem', display: 'grid', gap: '0.5rem' }}>
              {item.impactPoints.map((pt) => (
                <li key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9rem' }}>
                  <CheckCircle2 size={16} color="var(--color-success)" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', paddingTop: '0.75rem', borderTop: 'var(--glass-border)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {item.tags.map((tag) => (
                  <span key={tag} className="tech-pill">
                    {tag}
                  </span>
                ))}
              </div>

              {item.relatedProjectSlug && (
                <Link
                  to={`/projects/${item.relatedProjectSlug}/docs`}
                  className="btn-glass"
                  style={{ padding: '0.42rem 0.85rem', fontSize: '0.84rem' }}
                >
                  <BookOpen size={14} />
                  <span>Explore Related Docs</span>
                </Link>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
};
