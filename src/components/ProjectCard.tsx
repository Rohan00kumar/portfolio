import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Github, ExternalLink, BookOpen, Cpu, Globe, Terminal } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpenLivePreview: (project: ProjectItem) => void;
}

const CategoryIcon: React.FC<{ category: ProjectItem['category'] }> = ({ category }) => {
  if (category === 'ml') return <Cpu size={13} aria-hidden="true" />;
  if (category === 'web') return <Globe size={13} aria-hidden="true" />;
  return <Terminal size={13} aria-hidden="true" />;
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onOpenLivePreview,
}) => {
  return (
    <motion.article
      className="glass-card glass-card-interactive project-card"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.35) }}
    >
      <div className="project-thumb-frame">
        <img
          src={project.thumbnail}
          alt={`${project.title} illustration`}
          className="project-thumb-img"
          loading="lazy"
        />
        <span className="project-category-badge">
          <CategoryIcon category={project.category} />
          {project.categoryLabel}
        </span>
      </div>

      <div className="project-card-body">
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-subtitle">{project.subtitle}</p>
        <p className="project-card-overview">{project.overview}</p>

        <div className="project-tech-row" aria-label="Technologies used">
          {project.tech.map((t) => (
            <span key={t} className="tech-pill">
              {t}
            </span>
          ))}
        </div>

        <div className="project-actions-bar" role="group" aria-label={`${project.title} links`}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="proj-action-btn"
            title="Open GitHub Repository"
          >
            <Github size={15} aria-hidden="true" />
            <span>GitHub</span>
          </a>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-action-btn proj-action-btn--live"
              title="Open Live Demo"
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>Live</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenLivePreview(project)}
              className="proj-action-btn proj-action-btn--live"
              title="Preview Demo & Local Run Guide"
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>Live</span>
            </button>
          )}

          <Link
            to={`/projects/${project.slug}/docs`}
            className="proj-action-btn proj-action-btn--docs"
            title="Tech Stack Docs & Interview Prep"
          >
            <BookOpen size={15} aria-hidden="true" />
            <span>Docs</span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
