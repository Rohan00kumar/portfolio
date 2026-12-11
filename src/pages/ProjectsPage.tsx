import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Search, Cpu, Globe, Terminal, Layers } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { LiveDemoModal } from '../components/LiveDemoModal';

const CATEGORIES: Array<{ key: 'all' | ProjectCategory; label: string; icon: React.ElementType }> = [
  { key: 'all', label: 'All Projects', icon: Layers },
  { key: 'ml', label: 'Machine Learning', icon: Cpu },
  { key: 'web', label: 'Web Development', icon: Globe },
  { key: 'other', label: 'Systems & Other', icon: Terminal },
];

export const ProjectsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [livePreviewProject, setLivePreviewProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchCategory = activeCategory === 'all' || p.category === activeCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.overview.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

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
          <FolderGit2 size={14} /> Engineering Showcase
        </span>
        <h1 className="section-title">
          <span className="gradient-text">Featured Projects</span>
        </h1>
        <p className="section-subtitle">
          Uniformly sized cards with direct access to the GitHub repository, Live Demo preview, and
          deep-dive Tech Stack &amp; Interview Docs.
        </p>
      </div>

      <div className="projects-toolbar">
        <div className="filter-pills" role="toolbar" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                className={`filter-pill ${active ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.key)}
                aria-pressed={active}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="search-input-wrap">
          <Search size={16} className="search-input-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-input"
            placeholder="Search projects or tech..."
            aria-label="Search projects or technologies"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center' }}>
          <p style={{ margin: '0 0 1rem', color: 'var(--color-muted)' }}>
            No projects matched "{searchQuery}".
          </p>
          <button
            type="button"
            className="btn-glass"
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpenLivePreview={setLivePreviewProject}
            />
          ))}
        </div>
      )}

      <LiveDemoModal
        project={livePreviewProject}
        onClose={() => setLivePreviewProject(null)}
      />
    </motion.section>
  );
};
