import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
} from 'lucide-react';
import { SKILL_GROUPS, PREP_TOPIC_GROUPS, type SkillCategoryKey } from '../data/skills';
import { PROJECTS } from '../data/projects';

const CATEGORY_TABS: Array<{ key: SkillCategoryKey; label: string; icon: React.ElementType }> = [
  { key: 'all', label: 'All Skills', icon: Layers },
  { key: 'languages', label: 'Languages', icon: Code2 },
  { key: 'frameworks', label: 'Frameworks', icon: Wrench },
  { key: 'databases', label: 'Databases', icon: Database },
  { key: 'ml', label: 'AI & ML', icon: BrainCircuit },
  { key: 'tools', label: 'DevOps & APIs', icon: Cpu },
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

  const visibleGroups = useMemo(() => {
    if (selectedCategory === 'all') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.key === selectedCategory);
  }, [selectedCategory]);

  const getProjectTitle = (slug: string) =>
    PROJECTS.find((p) => p.slug === slug)?.title ?? slug;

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
          Core technologies mapped to real projects alongside essential CS, system design, and
          ML preparation topics.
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

                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--color-muted)', lineHeight: 1.5 }}>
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
    </motion.section>
  );
};
