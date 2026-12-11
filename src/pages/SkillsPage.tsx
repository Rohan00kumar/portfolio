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
} from 'lucide-react';
import { SKILL_GROUPS, type SkillCategoryKey } from '../data/skills';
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
          <Cpu size={14} /> Technical Capabilities
        </span>
        <h1 className="section-title">
          <span className="gradient-text">Skills &amp; Tech Stack</span>
        </h1>
        <p className="section-subtitle">
          Core languages, frameworks, databases, and machine learning tooling — mapped directly to
          production projects and documentation.
        </p>
      </div>

      <div className="filter-pills" style={{ justifyContent: 'center', marginBottom: '2rem' }} role="toolbar" aria-label="Filter skills by category">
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <strong style={{ fontSize: '0.95rem' }}>{skill.name}</strong>
                      <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-accent-primary)' }}>
                        {skill.level}%
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-muted)' }}>
                      {skill.tagline}
                    </p>
                    <div className="skill-meter-track" aria-hidden="true">
                      <motion.div
                        className="skill-meter-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.65, ease: [0.2, 0.9, 0.3, 1] }}
                      />
                    </div>
                    {skill.relatedProjectSlugs.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.35rem' }}>
                        {skill.relatedProjectSlugs.slice(0, 2).map((slug) => (
                          <Link
                            key={slug}
                            to={`/projects/${slug}/docs`}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.25rem',
                              fontSize: '0.72rem',
                              color: 'var(--color-accent-primary)',
                              textDecoration: 'none',
                              padding: '0.16rem 0.45rem',
                              borderRadius: 999,
                              background: 'rgba(var(--color-glow-rgba), 0.08)',
                              border: '1px solid rgba(var(--color-glow-rgba), 0.2)',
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
    </motion.section>
  );
};
