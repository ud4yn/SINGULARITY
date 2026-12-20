import { useState, type CSSProperties } from 'react'
import {
  personalWorlds,
  type PersonalWorld,
} from '../../data/content'
import { SectionHeading } from './SectionHeading'

export function PersonalUniverseSection() {
  const [selected, setSelected] = useState<PersonalWorld>(
    personalWorlds[0],
  )

  return (
    <section id="interests" className="section personal-section">
      <div className="section-shell">
        <SectionHeading
          index="06"
          label="Personal Universe"
          title="BEYOND THE BUILDER."
        />
        <p className="personal-intro">
          There is more to a person than the things they build. This is where
          curiosity turns into interests, imagination becomes inspiration and
          life exists beyond the screen.
        </p>

        <div className="personal-galaxy">
          <div className="personal-core" aria-hidden="true">
            <span />
            <strong>PERSONAL<br />UNIVERSE</strong>
          </div>
          <span className="orbit orbit-one" aria-hidden="true" />
          <span className="orbit orbit-two" aria-hidden="true" />

          {personalWorlds.map((world, index) => {
            const style = {
              '--world-index': index,
            } as CSSProperties
            return (
              <button
                key={world.id}
                type="button"
                className={`personal-world world-${world.kind} ${
                  selected.id === world.id ? 'is-selected' : ''
                }`}
                style={style}
                aria-pressed={selected.id === world.id}
                aria-label={`Explore ${world.title}`}
                onClick={() => setSelected(world)}
              >
                <span className="world-orb" aria-hidden="true">
                  <i />
                </span>
                <span className="world-label">
                  <small>{world.number}</small>
                  {world.title}
                </span>
              </button>
            )
          })}

          <aside
            className="personal-detail"
            aria-live="polite"
            aria-label={`${selected.title} details`}
          >
            <span className="personal-detail-index">
              {selected.number} / PERSONAL WORLD
            </span>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
            <ul>
              {selected.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </aside>
        </div>

        <p className="personal-closing">
          <strong>THE UNIVERSE IS BIGGER THAN THE CODE.</strong>
          Stay curious. Keep exploring. Never stop being a beginner.
        </p>
      </div>
    </section>
  )
}
