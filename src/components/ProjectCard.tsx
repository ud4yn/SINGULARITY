import type { MouseEvent } from 'react'
import type { Project } from '../data/content'

type ProjectCardProps = {
  project: Project
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const tilt = (event: MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--rx', `${-y * 5}deg`)
    event.currentTarget.style.setProperty('--ry', `${x * 7}deg`)
  }

  const reset = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--rx', '0deg')
    event.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <article
      className={`mission-card accent-${project.accent}`}
      onMouseMove={tilt}
      onMouseLeave={reset}
    >
      <div className="mission-preview" aria-hidden="true">
        <span className="preview-ring" />
        <span className="preview-grid" />
        <span className="preview-pulse" />
      </div>
      <div className="mission-copy">
        <span className="eyebrow">{project.eyebrow}</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="mission-stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <span className="mission-status">{project.status}</span>
        <div className="mission-actions">
          <button type="button" onClick={() => onOpen(project)}>
            VIEW RECORD
          </button>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              GITHUB ↗
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              LIVE DEMO ↗
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
