import { useState, type CSSProperties } from 'react'
import { frontierBranches, type FrontierBranch } from '../../data/content'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { SectionHeading } from './SectionHeading'

export function FrontierSection() {
  const [hovered, setHovered] = useState<string | null>(null)
  const [selected, setSelected] = useState<FrontierBranch | null>(null)
  const reducedMotion = useMediaQuery(
    '(prefers-reduced-motion: reduce)',
  )

  const active = hovered ?? selected?.id

  return (
    <section id="frontier" className="section frontier-section">
      <div className="section-shell">
        <SectionHeading
          index="05"
          label="The Next Frontier"
          title="THE JOURNEY CONTINUES."
        />
        <div className="frontier-intro">
          <p>
            Learning in public, contributing with care and exploring the
            open-source universe one meaningful pull request at a time.
          </p>
          <span>GOALS, POSSIBILITIES &amp; THINGS WORTH BUILDING</span>
        </div>

        <div
          className="frontier-constellation"
          aria-label="Interactive open-source goal constellation"
        >
          <div className="constellation-stage">
            <svg
              className="constellation-lines"
              viewBox="0 0 1000 700"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {frontierBranches.map((branch, index) => {
                const path = `M500 350 L${branch.position.x * 10} ${
                  branch.position.y * 7
                }`
                const isActive = active === branch.id
                return (
                  <g key={branch.id}>
                    <path
                      className={
                        isActive
                          ? 'constellation-path is-active'
                          : 'constellation-path'
                      }
                      d={path}
                    />
                    {!reducedMotion && (
                      <circle
                        className="constellation-particle"
                        r="3"
                        fill="rgba(255,255,255,.72)"
                      >
                        <animateMotion
                          dur={`${3.4 + index * 0.28}s`}
                          repeatCount="indefinite"
                          path={path}
                        />
                      </circle>
                    )}
                  </g>
                )
              })}
            </svg>

            <button
              type="button"
              className="constellation-core"
              onClick={() => setSelected(null)}
              aria-label="Reset open-source constellation"
            >
              <span>OPEN</span>
              <strong>SOURCE</strong>
            </button>

            {frontierBranches.map((branch) => {
              const style = {
                '--node-x': `${branch.position.x}%`,
                '--node-y': `${branch.position.y}%`,
              } as CSSProperties
              const isActive = active === branch.id
              return (
                <button
                  key={branch.id}
                  type="button"
                  className={
                    isActive
                      ? 'constellation-node is-active'
                      : 'constellation-node'
                  }
                  style={style}
                  aria-pressed={selected?.id === branch.id}
                  aria-label={`Open ${branch.title}`}
                  onMouseEnter={() => setHovered(branch.id)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(branch.id)}
                  onBlur={() => setHovered(null)}
                  onClick={() => setSelected(branch)}
                >
                  <span>{branch.number}</span>
                  <strong>{branch.title}</strong>
                </button>
              )
            })}
          </div>

          <aside
            className={
              selected
                ? 'frontier-detail is-visible'
                : 'frontier-detail'
            }
            aria-live="polite"
          >
            {selected ? (
              <>
                <div className="detail-heading">
                  <span>{selected.number} / OPEN SOURCE PATH</span>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close branch details"
                  >
                    ×
                  </button>
                </div>
                <h3>{selected.title}</h3>
                <p>{selected.description}</p>
                <ul>
                  {selected.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="detail-placeholder">
                <span>SELECT A BRANCH</span>
                <p>
                  Explore a direction to reveal the skills, communities and
                  experiences worth pursuing.
                </p>
              </div>
            )}
          </aside>
        </div>

        <p className="frontier-closing">
          <strong>THE BEST MISSIONS ARE STILL AHEAD.</strong>
          Every contribution begins with curiosity. Every meaningful project
          begins with a willingness to learn.
        </p>
      </div>
    </section>
  )
}
