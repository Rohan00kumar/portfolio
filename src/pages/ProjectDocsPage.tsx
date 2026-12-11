import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Github,
  ExternalLink,
  Layers,
  Cpu,
  ShieldAlert,
  HelpCircle,
  ChevronDown,
  Terminal,
  Copy,
  Check,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { LiveDemoModal } from '../components/LiveDemoModal';

export const ProjectDocsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];

  const [openQuestions, setOpenQuestions] = useState<Record<number, boolean>>({ 0: true });
  const [liveModalProject, setLiveModalProject] = useState<ProjectItem | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const toggleQuestion = (idx: number) => {
    setOpenQuestions((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const expandAll = () => {
    const allOpen: Record<number, boolean> = {};
    project.docs.interviewQA.forEach((_, i) => {
      allOpen[i] = true;
    });
    setOpenQuestions(allOpen);
  };

  const collapseAll = () => setOpenQuestions({});

  const handleCopySetup = () => {
    navigator.clipboard?.writeText(project.setupCommands.join('\n'));
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1800);
  };

  return (
    <motion.section
      className="container"
      style={{ paddingTop: '1.25rem' }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
    >
      <div style={{ marginBottom: '1.25rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
        <Link to="/projects" className="btn-glass" style={{ padding: '0.48rem 0.9rem', fontSize: '0.88rem' }}>
          <ArrowLeft size={15} />
          <span>Back to Projects</span>
        </Link>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass"
            style={{ padding: '0.48rem 0.9rem', fontSize: '0.88rem' }}
          >
            <Github size={15} />
            <span>GitHub Repo</span>
          </a>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon"
              style={{ padding: '0.48rem 0.95rem', fontSize: '0.88rem' }}
            >
              <ExternalLink size={15} />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn-neon"
              style={{ padding: '0.48rem 0.95rem', fontSize: '0.88rem' }}
              onClick={() => setLiveModalProject(project)}
            >
              <ExternalLink size={15} />
              <span>Live Demo Guide</span>
            </button>
          )}
        </div>
      </div>

      <div className="docs-layout">
        {/* Sidebar: Project Switcher */}
        <aside className="glass-card docs-sidebar" aria-label="Project Documentation Switcher">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.92rem', color: 'var(--color-accent-primary)' }}>
            <BookOpen size={16} />
            <span>Project Docs Explorer</span>
          </div>
          <p style={{ margin: '0.35rem 0 0.75rem', fontSize: '0.8rem', color: 'var(--color-muted)' }}>
            Switch projects to review tech-stack choices &amp; interview concepts.
          </p>
          <div className="docs-nav-list">
            {PROJECTS.map((p) => (
              <Link
                key={p.id}
                to={`/projects/${p.slug}/docs`}
                className={`docs-nav-link ${p.slug === project.slug ? 'active' : ''}`}
                onClick={() => setOpenQuestions({ 0: true })}
              >
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {p.title}
                </span>
              </Link>
            ))}
          </div>
        </aside>

        {/* Main Documentation Body */}
        <div className="docs-main">
          {/* Header Card */}
          <div className="glass-card docs-section-card">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
              <img
                src={project.thumbnail}
                alt={project.title}
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 14,
                  objectFit: 'cover',
                  border: 'var(--glass-border)',
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: '1 1 260px' }}>
                <span className="section-eyebrow" style={{ marginBottom: '0.45rem' }}>
                  {project.categoryLabel} Documentation
                </span>
                <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', marginBottom: '0.35rem' }}>
                  <span className="gradient-text">{project.title}</span>
                </h1>
                <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.96rem' }}>
                  {project.overview}
                </p>
              </div>
            </div>
          </div>

          {/* Architecture Flow */}
          <div className="glass-card docs-section-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.75rem' }}>
              <Layers size={20} color="var(--color-accent-primary)" />
              <h2 style={{ fontSize: '1.25rem' }}>System Architecture &amp; Data Flow</h2>
            </div>
            <p style={{ color: 'var(--color-muted)', marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              {project.docs.architectureSummary}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '0.75rem',
              }}
            >
              {project.docs.pipelineSteps.map((step, i) => (
                <div
                  key={step.label}
                  style={{
                    padding: '0.9rem',
                    borderRadius: 12,
                    border: '1px solid rgba(var(--color-glow-rgba), 0.25)',
                    background: 'rgba(var(--color-glow-rgba), 0.05)',
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--color-accent-primary)' }}>
                      STEP 0{i + 1}
                    </span>
                    {i < project.docs.pipelineSteps.length - 1 && (
                      <ArrowRight size={14} color="var(--color-accent-secondary)" aria-hidden="true" />
                    )}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '0.25rem' }}>
                    {step.label}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-muted)' }}>
                    {step.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Deep Dive */}
          <div className="glass-card docs-section-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '1rem' }}>
              <Cpu size={20} color="var(--color-accent-primary)" />
              <h2 style={{ fontSize: '1.25rem' }}>Tech Stack Deep-Dive &amp; Trade-offs</h2>
            </div>

            <div style={{ display: 'grid', gap: '0.9rem' }}>
              {project.docs.techDeepDive.map((item) => (
                <div
                  key={item.name}
                  style={{
                    padding: '1rem 1.15rem',
                    borderRadius: 12,
                    border: 'var(--glass-border)',
                    background: 'var(--chip-bg)',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.45rem' }}>
                    <strong style={{ color: 'var(--color-accent-primary)', fontSize: '1rem' }}>
                      {item.name}
                    </strong>
                    <span className="tech-pill">{item.role}</span>
                  </div>
                  <p style={{ margin: '0 0 0.35rem', fontSize: '0.9rem' }}>
                    <strong>Why chosen:</strong>{' '}
                    <span style={{ color: 'var(--color-muted)' }}>{item.whyChosen}</span>
                  </p>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>
                    <strong>Trade-off:</strong>{' '}
                    <span style={{ color: 'var(--color-muted)' }}>{item.tradeoff}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Challenges */}
          <div className="glass-card docs-section-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '1rem' }}>
              <ShieldAlert size={20} color="var(--color-accent-secondary)" />
              <h2 style={{ fontSize: '1.25rem' }}>Engineering Challenges &amp; Solutions</h2>
            </div>

            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {project.docs.challenges.map((c, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '1rem 1.15rem',
                    borderRadius: 12,
                    border: 'var(--glass-border)',
                    background: 'var(--chip-bg)',
                  }}
                >
                  <p style={{ margin: '0 0 0.35rem', fontSize: '0.93rem' }}>
                    <strong style={{ color: 'var(--color-error)' }}>Challenge:</strong> {c.challenge}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.93rem' }}>
                    <strong style={{ color: 'var(--color-success)' }}>Solution:</strong>{' '}
                    <span style={{ color: 'var(--color-muted)' }}>{c.solution}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interview Related Concepts & Q&A */}
          <div className="glass-card docs-section-card">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <HelpCircle size={20} color="var(--color-accent-primary)" />
                <h2 style={{ fontSize: '1.25rem' }}>Interview Concepts &amp; Q&amp;A</h2>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="button" className="btn-glass" style={{ padding: '0.35rem 0.7rem', fontSize: '0.8rem' }} onClick={expandAll}>
                  Expand All
                </button>
                <button type="button" className="btn-glass" style={{ padding: '0.35rem 0.7rem', fontSize: '0.8rem' }} onClick={collapseAll}>
                  Collapse All
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {project.docs.interviewQA.map((qa, idx) => {
                const isOpen = !!openQuestions[idx];
                return (
                  <div key={qa.question} className="interview-qa-item" data-open={isOpen}>
                    <button
                      type="button"
                      className="interview-qa-trigger"
                      onClick={() => toggleQuestion(idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{qa.question}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          flexShrink: 0,
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 180ms ease',
                          color: 'var(--color-accent-primary)',
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div className="interview-qa-answer">
                        <p style={{ margin: '0 0 0.75rem', color: 'var(--color-text)' }}>
                          {qa.answer}
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                          {qa.keyConcepts.map((kc) => (
                            <span
                              key={kc}
                              className="tech-pill"
                              style={{ borderColor: 'rgba(var(--color-glow-rgba), 0.3)', color: 'var(--color-accent-primary)' }}
                            >
                              {kc}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Local Setup Commands */}
          <div className="glass-card docs-section-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Terminal size={19} color="var(--color-accent-primary)" />
                <h2 style={{ fontSize: '1.15rem' }}>Quick Local Setup</h2>
              </div>
              <button type="button" className="btn-glass" style={{ padding: '0.35rem 0.75rem', fontSize: '0.82rem' }} onClick={handleCopySetup}>
                {copiedCmd ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedCmd ? 'Copied' : 'Copy Commands'}</span>
              </button>
            </div>
            <pre className="code-block" style={{ margin: 0 }}>
              {project.setupCommands.join('\n')}
            </pre>
          </div>
        </div>
      </div>

      <LiveDemoModal project={liveModalProject} onClose={() => setLiveModalProject(null)} />
    </motion.section>
  );
};
