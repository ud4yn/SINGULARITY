import { HUD } from './components/HUD'
import { LoadingScreen } from './components/LoadingScreen'
import { Navigation } from './components/Navigation'
import { PortfolioSections } from './components/sections/PortfolioSections'
import { HeroScene } from './components/space/HeroScene'
import { useJourney } from './hooks/useJourney'
import { useMediaQuery } from './hooks/useMediaQuery'

export default function App() {
  const { progressRef, progress, active, goTo } = useJourney()
  const mobile = useMediaQuery('(max-width: 720px)')
  const reducedMotion = useMediaQuery(
    '(prefers-reduced-motion: reduce)',
  )

  return (
    <div className="app">
      <div className="canvas-shell" aria-hidden="true">
        <HeroScene
          journeyRef={progressRef}
          quality={mobile ? 'mobile' : 'desktop'}
          reducedMotion={reducedMotion}
        />
      </div>
      <Navigation active={active} goTo={goTo} />
      <HUD active={active} progress={progress} />
      <PortfolioSections goTo={goTo} />
      <LoadingScreen />
    </div>
  )
}
