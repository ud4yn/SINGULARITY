import { useState, type CSSProperties } from 'react'
import { frontierBranches, type FrontierBranch } from '../../data/content'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { SectionHeading } from './SectionHeading'

const neighborPairs = [
  ['programs', 'communities'],
  ['communities', 'growth'],
  ['growth', 'contribution'],
  ['contribution', 'collaboration'],
  ['collaboration', 'build'],
  ['build', 'programs'],
] as const

function pointForBranch(branch: FrontierBranch) {
  return {
    x: branch.position.x * 10,
    y: branch.position.y * 7,
  }
}

function directPath(branch: FrontierBranch) {
  const point = pointForBranch(branch)
  const dx = point.x - 500
  const dy = point.y - 350
  return `M500 350 C${500 + dx * 0.34} ${350 + dy * 0.08} ${
    point.x - dx * 0.16
  } ${point.y - dy * 0.18} ${point.x} ${point.y}`
}

function neighborPath(from: FrontierBranch, to: FrontierBranch) {
  const start = pointForBranch(from)
  const end = pointForBranch(to)
  const midpointX = (start.x + end.x) / 2
  const midpointY = (start.y + end.y) / 2
  const bendX = (end.y - start.y) * 0.13
  const bendY = (start.x - end.x) * 0.13

  return `M${start.x} ${start.y} Q${midpointX + bendX} ${
    midpointY + bendY
  } ${end.x} ${end.y}`
}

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
              <path
                className="constellation-orbit constellation-orbit-one"
                d="M145 350 C220 170 780 170 855 350 C780 530 220 530 145 350 Z"
              />
              <path
                className="constellation-orbit constellation-orbit-two"
                d="M245 350 C315 235 685 235 755 350 C685 465 315 465 245 350 Z"
              />
              <path
                className="constellation-orbit constellation-orbit-three"
                d="M350 350 C385 285 615 285 650 350 C615 415 385 415 350 350 Z"
              />

              {frontierBranches.map((branch, index) => {
                const path = directPath(branch)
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

              {neighborPairs.map(([fromId, toId], index) => {
                const from = frontierBranches.find(
                  (branch) => branch.id === fromId,
                )
                const to = frontierBranches.find(
                  (branch) => branch.id === toId,
                )
                if (!from || !to) return null
                const path = neighborPath(from, to)
                const isActive =
                  active === from.id || active === to.id
                return (
                  <g key={`${fromId}-${toId}`}>
                    <path
                      className={
                        isActive
                          ? 'constellation-web-path is-active'
                          : 'constellation-web-path'
                      }
                      d={path}
                    />
                    {!reducedMotion && (
                      <circle
                        className="constellation-particle constellation-particle-web"
                        r="2.2"
                        fill="rgba(255,255,255,.62)"
                      >
                        <animateMotion
                          dur={`${4.6 + index * 0.22}s`}
                          repeatCount="indefinite"
                          path={path}
                        />
                      </circle>
                    )}
                  </g>
                )
              })}

              <circle
                className="constellation-anchor constellation-anchor-core"
                cx="500"
                cy="350"
                r="5"
              />
              {frontierBranches.map((branch) => {
                const point = pointForBranch(branch)
                return (
                  <circle
                    key={branch.id}
                    className="constellation-anchor"
                    cx={point.x}
                    cy={point.y}
                    r="4"
                  />
                )
              })}
              {neighborPairs.map(([fromId, toId]) => {
                const from = frontierBranches.find(
                  (branch) => branch.id === fromId,
                )
                const to = frontierBranches.find(
                  (branch) => branch.id === toId,
                )
                if (!from || !to) return null
                const start = pointForBranch(from)
                const end = pointForBranch(to)
                return (
                  <circle
                    key={`${fromId}-${toId}-anchor`}
                    className="constellation-anchor constellation-anchor-web"
                    cx={(start.x + end.x) / 2}
                    cy={(start.y + end.y) / 2}
                    r="2.6"
                  />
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
                '--node-x-mobile':
                  branch.position.x <= 50 ? '20%' : '80%',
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
