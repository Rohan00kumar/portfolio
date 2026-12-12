import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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
  Radio,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { LiveDemoModal } from '../components/LiveDemoModal';

const DOC_SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'interview-prep', label: 'Interview Q&A' },
  { id: 'local-setup', label: 'Setup' },
];

export const ProjectDocsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = Math.max(
    0,
    PROJECTS.findIndex((p) => p.slug === slug)
  );
  const project = PROJECTS[currentIndex] ?? PROJECTS[0];
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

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
      {/* Top Action Bar */}
      <div
        style={{
          marginBottom: '1.25rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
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
              <span>Open Live Demo</span>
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
        {/* Sidebar: Project Switcher + Section Jump Pills */}
        <aside className="glass-card docs-sidebar" aria-label="Project Documentation Switcher">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontWeight: 700,
              fontSize: '0.92rem',
              color: 'var(--color-accent-primary)',
            }}
          >
            <BookOpen size={16} />
            <span>Project Docs Explorer</span>
          </div>
          <p style={{ margin: '0.3rem 0 0.65rem', fontSize: '0.8rem', color: 'var(--color-muted)' }}>
            Switch projects or jump to a section below.
          </p>

          <div className="docs-nav-list">
            {PROJECTS.map((p) => (
              <Link
                key={p.id}
                to={`/projects/${p.slug}/docs`}
                className={`docs-nav-link ${p.slug === project.slug ? 'active' : ''}`}
                onClick={() => setOpenQuestions({ 0: true })}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 999,
                    flexShrink: 0,
                    background: p.liveUrl ? 'var(--color-success)' : 'rgba(148, 163, 184, 0.45)',
                  }}
                  title={p.liveUrl ? 'Live deployment available' : 'Repository build'}
                />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {p.title}
                </span>
              </Link>
            ))}
          </div>

          <div className="docs-anchor-row" aria-label="Jump to section">
            {DOC_SECTIONS.map((sec) => (
              <a key={sec.id} href={`#${sec.id}`} className="docs-anchor-pill">
                {sec.label}
              </a>
            ))}
          </div>
        </aside>

        {/* Main Documentation Body */}
        <div className="docs-main">
          {/* Header Card */}
          <article id="overview" className="glass-card docs-section-card">
            <div className="docs-header-row">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="docs-header-thumb"
              />
              <div style={{ flex: '1 1 0', minWidth: 0 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                    {project.categoryLabel}
                  </span>
                  {project.liveUrl ? (
                    <span
                      className="tech-pill"
                      style={{
                        borderColor: 'rgba(0, 224, 168, 0.35)',
                        color: 'var(--color-success)',
                      }}
                    >
                      <Radio size={12} /> Live Deployed
                    </span>
                  ) : (
                    <span className="tech-pill">Repository Build</span>
                  )}
                </div>

                <h1 style={{ fontSize: 'clamp(1.42rem, 3.2vw, 2.1rem)', marginBottom: '0.45rem' }}>
                  <span className="gradient-text">{project.title}</span>
                </h1>

                <p className="docs-justified" style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.96rem' }}>
                  {project.overview}
                </p>
              </div>
            </div>

            <div className="docs-meta-strip">
              <div className="docs-meta-box">
                <div style={{ fontSize: '0.74rem', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Primary Stack
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginTop: '0.2rem' }}>
                  {project.tech.join(' · ')}
                </div>
              </div>
              <div className="docs-meta-box">
                <div style={{ fontSize: '0.74rem', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Pipeline Stages
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginTop: '0.2rem', color: 'var(--color-accent-primary)' }}>
                  {project.docs.pipelineSteps.length} Architectural Steps
                </div>
              </div>
              <div className="docs-meta-box">
                <div style={{ fontSize: '0.74rem', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Interview Readiness
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginTop: '0.2rem', color: 'var(--color-success)' }}>
                  {project.docs.interviewQA.length} Core Q&amp;A Topics
                </div>
              </div>
            </div>
          </article>

          {/* Architecture Flow */}
          <article id="architecture" className="glass-card docs-section-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.75rem' }}>
              <Layers size={20} color="var(--color-accent-primary)" />
              <h2 style={{ fontSize: '1.22rem' }}>System Architecture &amp; Data Flow</h2>
            </div>
            <p className="docs-justified" style={{ color: 'var(--color-muted)', marginBottom: '1.15rem', fontSize: '0.94rem' }}>
              {project.docs.architectureSummary}
            </p>

            <div className="docs-pipeline-grid">
              {project.docs.pipelineSteps.map((step, i) => {
                const isLast = i === project.docs.pipelineSteps.length - 1;
                return (
                  <div key={step.label} className="docs-pipeline-card">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            color: isLast ? 'var(--color-success)' : 'var(--color-accent-primary)',
                            letterSpacing: '0.06em',
                          }}
                        >
                          {isLast ? `OUTPUT · STEP 0${i + 1}` : `STEP 0${i + 1}`}
                        </span>
                        {isLast ? (
                          <CheckCircle2 size={15} color="var(--color-success)" aria-hidden="true" />
                        ) : (
                          <ArrowRight size={14} color="var(--color-accent-secondary)" aria-hidden="true" />
                        )}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                        {step.label}
                      </div>
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--color-muted)', lineHeight: 1.55 }}>
                      {step.detail}
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          {/* Tech Stack Deep Dive */}
          <article id="tech-stack" className="glass-card docs-section-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '1.05rem' }}>
              <Cpu size={20} color="var(--color-accent-primary)" />
              <h2 style={{ fontSize: '1.22rem' }}>Tech Stack Deep-Dive &amp; Trade-offs</h2>
            </div>

            <div className="docs-tech-grid">
              {project.docs.techDeepDive.map((item) => (
                <div key={item.name} className="docs-tech-card">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <strong style={{ color: 'var(--color-accent-primary)', fontSize: '1.02rem' }}>
                      {item.name}
                    </strong>
                    <span className="tech-pill" style={{ alignSelf: 'flex-start' }}>
                      {item.role}
                    </span>
                  </div>
                  <p className="docs-justified" style={{ margin: 0, fontSize: '0.9rem' }}>
                    <strong>Why chosen:</strong>{' '}
                    <span style={{ color: 'var(--color-muted)' }}>{item.whyChosen}</span>
                  </p>
                  <p className="docs-justified" style={{ margin: 0, fontSize: '0.9rem' }}>
                    <strong>Trade-off:</strong>{' '}
                    <span style={{ color: 'var(--color-muted)' }}>{item.tradeoff}</span>
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* Engineering Challenges */}
          <article id="challenges" className="glass-card docs-section-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '1.05rem' }}>
              <ShieldAlert size={20} color="var(--color-accent-secondary)" />
              <h2 style={{ fontSize: '1.22rem' }}>Engineering Challenges &amp; Solutions</h2>
            </div>

            <div style={{ display: 'grid', gap: '0.9rem' }}>
              {project.docs.challenges.map((c, idx) => (
                <div key={idx} className="docs-challenge-split">
                  <div className="docs-challenge-col docs-challenge-col--problem">
                    <div
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        color: 'var(--color-error)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        marginBottom: '0.35rem',
                      }}
                    >
                      Challenge 0{idx + 1}
                    </div>
                    <p className="docs-justified" style={{ margin: 0, fontSize: '0.91rem' }}>
                      {c.challenge}
                    </p>
                  </div>
                  <div className="docs-challenge-col docs-challenge-col--solution">
                    <div
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        color: 'var(--color-success)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        marginBottom: '0.35rem',
                      }}
                    >
                      Engineered Solution
                    </div>
                    <p className="docs-justified" style={{ margin: 0, fontSize: '0.91rem', color: 'var(--color-muted)' }}>
                      {c.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Interview Related Concepts & Q&A */}
          <article id="interview-prep" className="glass-card docs-section-card">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '1.05rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <HelpCircle size={20} color="var(--color-accent-primary)" />
                <h2 style={{ fontSize: '1.22rem' }}>Interview Concepts &amp; Q&amp;A</h2>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn-glass"
                  style={{ padding: '0.35rem 0.7rem', fontSize: '0.8rem' }}
                  onClick={expandAll}
                >
                  Expand All
                </button>
                <button
                  type="button"
                  className="btn-glass"
                  style={{ padding: '0.35rem 0.7rem', fontSize: '0.8rem' }}
                  onClick={collapseAll}
                >
                  Collapse All
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.8rem' }}>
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
                      <span style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                        <span
                          style={{
                            fontSize: '0.74rem',
                            fontWeight: 800,
                            padding: '0.2rem 0.5rem',
                            borderRadius: 6,
                            background: 'rgba(var(--color-glow-rgba), 0.14)',
                            color: 'var(--color-accent-primary)',
                            flexShrink: 0,
                            marginTop: '0.1rem',
                          }}
                        >
                          Q{idx + 1}
                        </span>
                        <span>{qa.question}</span>
                      </span>
                      <ChevronDown
                        size={18}
                        style={{
                          flexShrink: 0,
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 200ms ease',
                          color: 'var(--color-accent-primary)',
                        }}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="interview-qa-answer">
                            <p className="docs-justified" style={{ margin: '0 0 0.85rem', color: 'var(--color-text)' }}>
                              {qa.answer}
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                              {qa.keyConcepts.map((kc) => (
                                <span
                                  key={kc}
                                  className="tech-pill"
                                  style={{
                                    borderColor: 'rgba(var(--color-glow-rgba), 0.3)',
                                    color: 'var(--color-accent-primary)',
                                  }}
                                >
                                  {kc}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </article>

          {/* Local Setup Commands */}
          <article id="local-setup" className="glass-card docs-section-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', gap: '0.5rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Terminal size={19} color="var(--color-accent-primary)" />
                <h2 style={{ fontSize: '1.15rem' }}>Deployment &amp; Quick Setup</h2>
              </div>
              <button
                type="button"
                className="btn-glass"
                style={{ padding: '0.35rem 0.75rem', fontSize: '0.82rem' }}
                onClick={handleCopySetup}
              >
                {copiedCmd ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="code-block" style={{ margin: 0 }}>
              {project.setupCommands.join('\n')}
            </pre>
          </article>

          {/* Previous / Next Project Pager */}
          <div className="docs-pager">
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.slug}/docs`}
                className="glass-card glass-card-interactive"
                style={{ padding: '1rem 1.15rem', textDecoration: 'none', color: 'var(--color-text)' }}
                onClick={() => setOpenQuestions({ 0: true })}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--color-muted)', marginBottom: '0.25rem' }}>
                  <ArrowLeft size={13} /> Previous Project
                </div>
                <div style={{ fontWeight: 700, color: 'var(--color-accent-primary)' }}>{prevProject.title}</div>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                to={`/projects/${nextProject.slug}/docs`}
                className="glass-card glass-card-interactive"
                style={{ padding: '1rem 1.15rem', textDecoration: 'none', color: 'var(--color-text)', textAlign: 'right' }}
                onClick={() => setOpenQuestions({ 0: true })}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--color-muted)', marginBottom: '0.25rem' }}>
                  Next Project <ArrowRight size={13} />
                </div>
                <div style={{ fontWeight: 700, color: 'var(--color-accent-primary)' }}>{nextProject.title}</div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>

      <LiveDemoModal project={liveModalProject} onClose={() => setLiveModalProject(null)} />
    </motion.section>
  );
};
