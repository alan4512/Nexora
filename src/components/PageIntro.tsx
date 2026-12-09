import type { ReactNode } from 'react'

type PageIntroProps = {
  eyebrow: string
  title: string
  lead?: ReactNode
}

/** Page heading block: small label, the page's only h1, and a short lead. */
export default function PageIntro({ eyebrow, title, lead }: PageIntroProps) {
  return (
    <header className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">{title}</h1>
      {lead ? <p className="page-lead">{lead}</p> : null}
    </header>
  )
}
