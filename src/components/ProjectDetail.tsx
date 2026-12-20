import { useEffect } from 'react'
import type { Project } from '../data/content'

type ProjectDetailProps = {
  project: Project
  onClose: () => void
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [onClose])

  return (
    <div className="project-overlay" role="presentation" onMouseDown={onClose}>
      <section
        className={`project-dialog accent-${project.accent}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="dialog-close"
          type="button"
          onClick={onClose}
          aria-label="Close project detail"
        >
          ×
        </button>
        <span className="eyebrow">{project.eyebrow}</span>
        <h2 id="project-dialog-title">{project.name}</h2>
        <p>{project.details}</p>
        <div className="dialog-meta">
          <span>{project.status}</span>
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="dialog-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              OPEN GITHUB ↗
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              OPEN LIVE DEMO ↗
            </a>
          )}
          {!project.github && !project.demo && (
            <span>NO PUBLIC LINK CONFIGURED</span>
          )}
        </div>
      </section>
    </div>
  )
}
