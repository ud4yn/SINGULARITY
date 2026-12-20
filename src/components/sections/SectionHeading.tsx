type SectionHeadingProps = {
  index: string
  label: string
  title: string
}

export function SectionHeading({
  index,
  label,
  title,
}: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <span>
        {index} / {label}
      </span>
      <h2>{title}</h2>
    </header>
  )
}
