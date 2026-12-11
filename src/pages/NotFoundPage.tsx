import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, FolderGit2 } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <motion.section
      className="container"
      style={{ paddingTop: '4rem', textAlign: 'center' }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
    >
      <div className="glass-card" style={{ maxWidth: 520, margin: '0 auto', padding: '2.5rem 1.75rem' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>
          <span className="gradient-text">404</span>
        </h1>
        <h2 style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}>Route Not Found</h2>
        <p style={{ color: 'var(--color-muted)', marginBottom: '1.5rem' }}>
          The page you are looking for does not exist or moved to a dedicated route.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/" className="btn-neon">
            <Home size={16} />
            <span>Back Home</span>
          </Link>
          <Link to="/projects" className="btn-glass">
            <FolderGit2 size={16} />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </motion.section>
  );
};
