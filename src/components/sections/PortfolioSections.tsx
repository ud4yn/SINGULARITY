import { useState } from 'react'
import { GlassPanel } from '../GlassPanel'
import { ProjectCard } from '../ProjectCard'
import { ProjectDetail } from '../ProjectDetail'
import {
  destinations,
  frontierGoals,
  projects,
  skillGroups,
  type Project,
} from '../../data/content'

type PortfolioSectionsProps = {
  goTo: (id: string) => void
}

function SectionHeading({
  index,
  label,
  title,
}: {
  index: string
  label: string
  title: string
}) {
  return (
    <header className="section-heading">
      <span>
        {index} / {label}
      </span>
      <h2>{title}</h2>
    </header>
  )
}

function Hero({ goTo }: { goTo: (id: string) => void }) {
  return (
    <section id="departure" className="section hero-section">
      <div className="hero-copy">
        <span className="hero-kicker">INTERACTIVE DEVELOPER UNIVERSE</span>
        <h1>SINGULARITY</h1>
        <p className="hero-tagline">BUILDING BEYOND LIMITS.</p>
        <p className="hero-subtitle">
          Curious by nature. Building by exploration.
        </p>
        <p className="hero-introduction">
          Exploring ideas, building software and discovering what technology
          can make possible.
        </p>
        <div className="hero-actions">
          <button type="button" onClick={() => goTo('missions')}>
            EXPLORE MY UNIVERSE
          </button>
          <button type="button" onClick={() => goTo('missions')}>
            VIEW MISSIONS
          </button>
        </div>
      </div>
      <button
        type="button"
        className="scroll-cue"
        onClick={() => goTo('captain')}
        aria-label="Scroll to captain section"
      >
        <span>SCROLL TO TRAVEL</span>
        <i />
      </button>
    </section>
  )
}

function About() {
  return (
    <section id="captain" className="section about-section">
      <div className="section-shell">
        <SectionHeading
          index="02"
          label="The Captain"
          title="CURIOUS BY DESIGN."
        />
        <div className="about-layout">
          <GlassPanel className="profile-panel">
            <div className="profile-orb" aria-hidden="true">
              <span />
            </div>
            <div>
              <span className="eyebrow">CAPTAIN PROFILE / 01</span>
              <h3>UDAY N.</h3>
              <p>Computer Science and Engineering student</p>
              <p>The National Institute of Engineering, Mysuru, India</p>
            </div>
          </GlassPanel>
          <div className="about-copy">
            <p className="large-copy">
              I&apos;m a computer science student interested in building useful
              software, exploring emerging technologies and learning by
              creating real projects.
            </p>
            <p>
              My interests span software development, AI, open-source,
              blockchain and creative technology. I enjoy turning ideas into
              working experiences and continuously exploring what comes next.
            </p>
            <div className="about-tags" aria-label="Areas of interest">
              <span>SOFTWARE</span>
              <span>AI</span>
              <span>OPEN SOURCE</span>
              <span>BLOCKCHAIN</span>
              <span>CREATIVE TECH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <>
      <section id="missions" className="section missions-section">
        <div className="section-shell">
          <SectionHeading
            index="03"
            label="Mission Archives"
            title="SELECTED MISSIONS."
          />
          <p className="section-intro">
            Real projects, documented scope and transparent limitations.
          </p>
          <div className="mission-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={setSelected}
              />
            ))}
          </div>
        </div>
      </section>
      {selected && (
        <ProjectDetail project={selected} onClose={() => setSelected(null)} />
      )}
    </>
  )
}

function Skills() {
  return (
    <section id="arsenal" className="section arsenal-section">
      <div className="section-shell">
        <SectionHeading
          index="04"
          label="Arsenal"
          title="TOOLS FOR EXPLORATION."
        />
        <div className="arsenal-grid">
          {skillGroups.map((group, groupIndex) => (
            <GlassPanel key={group.label} className="arsenal-module">
              <span className="module-index">0{groupIndex + 1}</span>
              <h3>{group.label}</h3>
              <div className="module-items">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  )
}

function Frontier() {
  return (
    <section id="frontier" className="section frontier-section">
      <div className="section-shell">
        <SectionHeading
          index="05"
          label="The Next Frontier"
          title="THE JOURNEY CONTINUES."
        />
        <div className="frontier-layout">
          <div className="frontier-copy">
            <p className="large-copy">
              Learning in public, contributing with care and exploring the
              open-source universe one meaningful pull request at a time.
            </p>
            <p>
              These are goals and areas of exploration — not achievements or
              accepted positions.
            </p>
          </div>
          <div className="navigation-chart" aria-label="Open-source goals">
            <span className="chart-line chart-line-a" />
            <span className="chart-line chart-line-b" />
            {frontierGoals.map((goal, index) => (
              <div className={`chart-node node-${index + 1}`} key={goal}>
                <i />
                <span>{goal}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Interests() {
  return (
    <section id="interests" className="section interests-section">
      <div className="section-shell interests-layout">
        <SectionHeading
          index="06"
          label="Personal Universe"
          title="BEYOND THE CODE."
        />
        <div className="interests-copy">
          <p>
            Anime, manga, manhwa, science fiction and creative digital
            experiences keep the imagination active outside the editor.
          </p>
          <div className="interest-orbits" aria-hidden="true">
            <span>ANIME</span>
            <span>MANGA</span>
            <span>MANHWA</span>
            <span>SCI-FI</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="transmission" className="section contact-section">
      <div className="section-shell">
        <SectionHeading
          index="07"
          label="Transmission"
          title="LET'S BUILD SOMETHING BEYOND."
        />
        <GlassPanel className="contact-terminal">
          <p>
            Have an idea, an opportunity or something interesting to build?
            Let&apos;s connect.
          </p>
          <div className="contact-links">
            <a
              href="https://github.com/ud4yn"
              target="_blank"
              rel="noreferrer"
            >
              <span>GITHUB</span>
              github.com/ud4yn ↗
            </a>
            <span className="contact-placeholder">
              <span>LINKEDIN</span>
              NOT CONFIGURED
            </span>
            <span className="contact-placeholder">
              <span>EMAIL</span>
              NOT CONFIGURED
            </span>
            <span className="contact-placeholder">
              <span>RESUME</span>
              NO FILE AVAILABLE
            </span>
          </div>
        </GlassPanel>
        <p className="final-message">THE UNIVERSE IS STILL EXPANDING.</p>
      </div>
    </section>
  )
}

export function PortfolioSections({ goTo }: PortfolioSectionsProps) {
  return (
    <main className="journey">
      <Hero goTo={goTo} />
      <About />
      <Projects />
      <Skills />
      <Frontier />
      <Interests />
      <Contact />
      <div className="sr-only">
        {destinations.map((destination) => destination.label).join(', ')}
      </div>
    </main>
  )
}
