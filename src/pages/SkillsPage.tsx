import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu,
  Code2,
  Layers,
  Database,
  BrainCircuit,
  Wrench,
  BookOpen,
  Compass,
  Sparkles,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import {
  SKILL_GROUPS,
  PREP_TOPIC_GROUPS,
  HIGH_FREQ_QA,
  type SkillCategoryKey,
  type HighFreqCategory,
} from '../data/skills';
import { PROJECTS } from '../data/projects';

const CATEGORY_TABS: Array<{ key: SkillCategoryKey; label: string; icon: React.ElementType }> = [
  { key: 'all', label: 'All Skills', icon: Layers },
  { key: 'languages', label: 'Languages', icon: Code2 },
  { key: 'frameworks', label: 'Frameworks', icon: Wrench },
  { key: 'databases', label: 'Databases', icon: Database },
  { key: 'ml', label: 'AI & ML', icon: BrainCircuit },
  { key: 'tools', label: 'DevOps & APIs', icon: Cpu },
];

const QA_TABS: Array<{ key: HighFreqCategory; label: string }> = [
  { key: 'all', label: 'All Topics' },
  { key: 'dsa', label: 'DSA & Logic' },
  { key: 'frontend', label: 'React & Frontend' },
  { key: 'backend', label: 'Node & System Design' },
  { key: 'databases', label: 'MongoDB & SQL' },
  { key: 'aiml', label: 'Python & AI/ML' },
];

const GROUP_ICONS: Record<string, React.ElementType> = {
  languages: Code2,
  frameworks: Layers,
  databases: Database,
  ml: BrainCircuit,
  tools: Wrench,
};

export const SkillsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryKey>('all');
  const [selectedQACategory, setSelectedQACategory] = useState<HighFreqCategory>('all');
  const [openQAs, setOpenQAs] = useState<Record<string, boolean>>({ hq1: true });

  const visibleGroups = useMemo(() => {
    if (selectedCategory === 'all') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.key === selectedCategory);
  }, [selectedCategory]);

  const visibleQAs = useMemo(() => {
    if (selectedQACategory === 'all') return HIGH_FREQ_QA;
    return HIGH_FREQ_QA.filter((q) => q.category === selectedQACategory);
  }, [selectedQACategory]);

  const getProjectTitle = (slug: string) =>
    PROJECTS.find((p) => p.slug === slug)?.title ?? slug;

  const toggleQA = (id: string) => {
    setOpenQAs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllQA = () => {
    const next: Record<string, boolean> = {};
    visibleQAs.forEach((q) => {
      next[q.id] = true;
    });
    setOpenQAs(next);
  };

  const collapseAllQA = () => setOpenQAs({});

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
          <Cpu size={14} /> Technical Capabilities &amp; Prep
        </span>
        <h1 className="section-title">
          <span className="gradient-text">Skills &amp; Interview Concepts</span>
        </h1>
        <p className="section-subtitle">
          Core technologies mapped to real projects alongside essential CS concepts and high-frequency
          interview questions with answers.
        </p>
      </div>

      {/* Category Filters */}
      <div
        className="filter-pills"
        style={{ justifyContent: 'center', marginBottom: '2rem' }}
        role="toolbar"
        aria-label="Filter skills by category"
      >
        {CATEGORY_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = selectedCategory === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              className={`filter-pill ${active ? 'active' : ''}`}
              onClick={() => setSelectedCategory(tab.key)}
              aria-pressed={active}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Skills Cards (No percentages — clean skill names & project links) */}
      <div className="skills-category-grid">
        {visibleGroups.map((group, gIdx) => {
          const GroupIcon = GROUP_ICONS[group.key] || Cpu;
          return (
            <motion.article
              key={group.key}
              className="glass-card glass-card-interactive skill-group-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: gIdx * 0.06 }}
            >
              <div className="skill-group-head">
                <div className="skill-group-icon">
                  <GroupIcon size={22} />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{group.title}</h2>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--color-muted)' }}>
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="skill-items-grid">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="skill-item-tile">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <span
                        aria-hidden="true"
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: 999,
                          background: 'var(--color-accent-primary)',
                          boxShadow: '0 0 8px var(--color-accent-primary)',
                          flexShrink: 0,
                        }}
                      />
                      <strong style={{ fontSize: '0.98rem' }}>{skill.name}</strong>
                    </div>

                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--color-muted)', lineHeight: 1.55 }}>
                      {skill.tagline}
                    </p>

                    {skill.relatedProjectSlugs.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: 'auto', paddingTop: '0.45rem' }}>
                        {skill.relatedProjectSlugs.slice(0, 2).map((slug) => (
                          <Link
                            key={slug}
                            to={`/projects/${slug}/docs`}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.25rem',
                              fontSize: '0.73rem',
                              color: 'var(--color-accent-primary)',
                              textDecoration: 'none',
                              padding: '0.18rem 0.5rem',
                              borderRadius: 999,
                              background: 'rgba(var(--color-glow-rgba), 0.08)',
                              border: '1px solid rgba(var(--color-glow-rgba), 0.22)',
                            }}
                          >
                            <BookOpen size={10} />
                            <span>{getProjectTitle(slug)}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Important Interview & Engineering Prep Concepts */}
      <div style={{ marginTop: '3.5rem' }}>
        <div className="section-header" style={{ marginBottom: '2rem' }}>
          <span className="section-eyebrow">
            <Compass size={14} /> Interview Preparation Guide
          </span>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
            <span className="gradient-text">Core Engineering &amp; CS Concepts</span>
          </h2>
          <p className="section-subtitle">
            Key foundational topics and architectural patterns to revise alongside project walkthroughs.
          </p>
        </div>

        <div className="prep-topics-grid">
          {PREP_TOPIC_GROUPS.map((group, idx) => (
            <motion.article
              key={group.id}
              className="glass-card glass-card-interactive skill-group-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
            >
              <div className="skill-group-head">
                <div className="skill-group-icon">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.2rem' }}>{group.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {group.items.map((item) => (
                  <div key={item.topic} className="prep-topic-item">
                    <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--color-accent-primary)', marginBottom: '0.28rem' }}>
                      {item.topic}
                    </div>
                    <p className="docs-justified" style={{ margin: '0 0 0.35rem', fontSize: '0.86rem', color: 'var(--color-text)' }}>
                      {item.summary}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-muted)' }}>
                      <strong style={{ color: 'var(--color-success)' }}>Prep focus:</strong> {item.keyTakeaway}
                    </p>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* High-Frequency Interview Questions & Answers */}
      <div style={{ marginTop: '3.5rem' }}>
        <div className="section-header" style={{ marginBottom: '1.75rem' }}>
          <span className="section-eyebrow">
            <HelpCircle size={14} /> Rapid Revision Deck
          </span>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
            <span className="gradient-text">High-Frequency Interview Questions</span>
          </h2>
          <p className="section-subtitle">
            Concise, structured answers to frequently asked software engineering, database, DSA, and ML questions.
          </p>
        </div>

        <div className="glass-card docs-section-card">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              marginBottom: '1.25rem',
            }}
          >
            <div className="filter-pills" role="toolbar" aria-label="Filter interview questions">
              {QA_TABS.map((tab) => {
                const active = selectedQACategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    className={`filter-pill ${active ? 'active' : ''}`}
                    style={{ padding: '0.4rem 0.85rem', fontSize: '0.84rem' }}
                    onClick={() => setSelectedQACategory(tab.key)}
                    aria-pressed={active}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn-glass"
                style={{ padding: '0.38rem 0.75rem', fontSize: '0.8rem' }}
                onClick={expandAllQA}
              >
                Expand All
              </button>
              <button
                type="button"
                className="btn-glass"
                style={{ padding: '0.38rem 0.75rem', fontSize: '0.8rem' }}
                onClick={collapseAllQA}
              >
                Collapse All
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '0.8rem' }}>
            {visibleQAs.map((qa, idx) => {
              const isOpen = !!openQAs[qa.id];
              return (
                <div key={qa.id} className="interview-qa-item" data-open={isOpen}>
                  <button
                    type="button"
                    className="interview-qa-trigger"
                    onClick={() => toggleQA(qa.id)}
                    aria-expanded={isOpen}
                  >
                    <span style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', flex: 1 }}>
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
                      <span style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        <span>{qa.question}</span>
                        <span style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--color-accent-secondary)' }}>
                          {qa.categoryLabel}
                        </span>
                      </span>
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
                            {qa.keyPoints.map((kp) => (
                              <span
                                key={kp}
                                className="tech-pill"
                                style={{
                                  borderColor: 'rgba(var(--color-glow-rgba), 0.3)',
                                  color: 'var(--color-accent-primary)',
                                }}
                              >
                                {kp}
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
        </div>
      </div>
    </motion.section>
  );
};
