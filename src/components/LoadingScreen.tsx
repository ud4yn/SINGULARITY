import { useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'

export function LoadingScreen() {
  const { active, progress, errors } = useProgress()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!active && progress >= 100) {
      const timeout = window.setTimeout(() => setVisible(false), 500)
      return () => window.clearTimeout(timeout)
    }
    if (errors.length > 0) {
      const timeout = window.setTimeout(() => setVisible(false), 900)
      return () => window.clearTimeout(timeout)
    }
  }, [active, progress, errors.length])

  if (!visible) return null

  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-orbit" aria-hidden="true">
        <span />
      </div>
      <p>SINGULARITY</p>
      <span>
        {errors.length > 0
          ? 'STATIC FALLBACK AVAILABLE'
          : active
            ? `INITIALIZING ASSETS ${Math.round(progress)}%`
            : 'UNIVERSE READY'}
      </span>
    </div>
  )
}
