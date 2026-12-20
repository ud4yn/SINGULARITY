import { useEffect, useRef, useState } from 'react'
import { destinations } from '../data/content'

export function useJourney() {
  const progressRef = useRef(0)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState(destinations[0].id)

  useEffect(() => {
    let frame = 0

    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const nextProgress = max > 0 ? window.scrollY / max : 0
        progressRef.current = nextProgress
        setProgress(nextProgress)

        const marker = window.scrollY + window.innerHeight * 0.45
        let nextActive = destinations[0].id
        for (const destination of destinations) {
          const element = document.getElementById(destination.id)
          if (element && element.offsetTop <= marker) {
            nextActive = destination.id
          }
        }
        setActive(nextActive)
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    })
  }

  return { progressRef, progress, active, goTo }
}
