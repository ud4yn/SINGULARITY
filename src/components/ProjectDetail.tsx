import { useEffect, useRef } from 'react'
import type { Project } from '../data/content'

type ProjectDetailProps = {
  project: Project
  onClose: () => void
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const dialogRef = useRef<HTMLElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [onClose])

  return (
    <div className="project-overlay" role="presentation" onMouseDown={onClose}>
      <section
        ref={dialogRef}
        className={`project-dialog accent-${project.accent}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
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
