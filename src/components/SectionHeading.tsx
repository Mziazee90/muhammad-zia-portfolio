import type { ReactNode } from 'react'

interface SectionHeadingProps {
  number: string
  eyebrow: string
  title: ReactNode
  description?: string
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div className="section-heading__label">
        <span className="section-heading__number">{number}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-heading__body">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </div>
  )
}
