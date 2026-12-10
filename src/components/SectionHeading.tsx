import { Link } from 'react-router-dom'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  intro?: string
  link?: {
    to: string
    label: string
  }
}

/** Heading row of a Home page section: label, h2, short intro and an optional link. */
export default function SectionHeading({ id, eyebrow, title, intro, link }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title" id={id}>
          {title}
        </h2>
      </div>
      {intro || link ? (
        <div className="section-aside">
          {intro ? <p className="section-intro">{intro}</p> : null}
          {link ? (
            <Link className="text-link" to={link.to}>
              {link.label}
              <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
