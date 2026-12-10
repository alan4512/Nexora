import type { ReactNode } from 'react'
import Heading, { type HeadingLevel } from './Heading'

type InfoCardProps = {
  title: string
  headingLevel?: HeadingLevel
  children: ReactNode
}

/** A titled content card used for page sections. */
export default function InfoCard({ title, headingLevel = 2, children }: InfoCardProps) {
  return (
    <li className="info-card">
      <Heading level={headingLevel} className="info-card-title">
        {title}
      </Heading>
      <div className="info-card-body">{children}</div>
    </li>
  )
}
