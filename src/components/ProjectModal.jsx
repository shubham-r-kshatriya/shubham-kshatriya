import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close case study">
          <X size={18} />
        </button>

        <span className="eyebrow eyebrow-accent">
          {project.index} / {project.category} · {project.year}
        </span>

        <h3 className="chapter-title" style={{ fontSize: 'clamp(1.85rem, 4vw, 2.75rem)', marginBottom: 16 }}>
          {project.title}
        </h3>

        <p className="about-body" style={{ marginBottom: 26 }}>
          {project.summary}
        </p>

        <div style={{ marginBottom: 24 }}>
          <span className="eyebrow" style={{ marginBottom: 14, display: 'inline-block' }}>
            ENGINEERING OUTCOMES
          </span>
          <ul className="editorial-bullets">
            {project.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>

        <div className="work-tags" style={{ marginBottom: 30 }}>
          {project.stack.map((tech) => (
            <span key={tech} className="work-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="hero-actions">
          {project.hasLinks && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="pill-link"
            >
              {project.liveLabel || 'View Demo / Repo'} <ArrowUpRight size={16} />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            <GithubIcon size={16} /> {project.githubLabel || 'GitHub Profile'}
          </a>
        </div>
      </div>
    </div>
  );
}
