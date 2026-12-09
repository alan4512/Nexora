import type { ReactNode } from 'react'

type InfoCardProps = {
  title: string
  children: ReactNode
}

/** A titled content card used for page sections. */
export default function InfoCard({ title, children }: InfoCardProps) {
  return (
    <li className="info-card">
      <h2 className="info-card-title">{title}</h2>
      <div className="info-card-body">{children}</div>
    </li>
  )
}
