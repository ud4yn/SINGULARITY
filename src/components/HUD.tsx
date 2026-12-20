import { destinations } from '../data/content'

type HUDProps = {
  active: string
  progress: number
}

export function HUD({ active, progress }: HUDProps) {
  const destination =
    destinations.find((item) => item.id === active) ?? destinations[0]

  return (
    <aside className="hud" aria-label="Journey status">
      <div className="hud-status">
        <span>DESTINATION</span>
        <strong>
          {destination.index} / {destination.label.toUpperCase()}
        </strong>
      </div>
      <div className="hud-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
    </aside>
  )
}
