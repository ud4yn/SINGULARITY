import { useState } from 'react'
import { destinations } from '../data/content'

type NavigationProps = {
  active: string
  goTo: (id: string) => void
}

export function Navigation({ active, goTo }: NavigationProps) {
  const [open, setOpen] = useState(false)

  const navigate = (id: string) => {
    setOpen(false)
    goTo(id)
  }

  return (
    <header className="navigation">
      <button
        className="wordmark"
        type="button"
        onClick={() => navigate('departure')}
        aria-label="Go to departure"
      >
        SINGULARITY
      </button>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
        <span className="sr-only">Toggle navigation</span>
      </button>

      <nav
        id="primary-navigation"
        className={open ? 'navigation-links is-open' : 'navigation-links'}
        aria-label="Primary navigation"
      >
        {destinations
          .filter((destination) => destination.id !== 'interests')
          .map((destination) => (
          <button
            key={destination.id}
            type="button"
            className={active === destination.id ? 'is-active' : ''}
            aria-current={active === destination.id ? 'page' : undefined}
            onClick={() => navigate(destination.id)}
          >
            <span>{destination.index}</span>
            {destination.label}
          </button>
          ))}
      </nav>
    </header>
  )
}
