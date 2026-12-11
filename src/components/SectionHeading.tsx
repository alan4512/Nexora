import LocalizedLink from './LocalizedLink'
import Text, { type Content } from './Text'

type SectionHeadingProps = {
  id: string
  eyebrow: Content
  title: Content
  intro?: Content
  link?: {
    to: string
    label: string
  }
}

/** Heading row of a page section: label, h2, short intro and an optional link. */
export default function SectionHeading({ id, eyebrow, title, intro, link }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <Text value={eyebrow} />
        </p>
        <h2 className="section-title" id={id}>
          <Text value={title} />
        </h2>
      </div>
      {intro || link ? (
        <div className="section-aside">
          {intro ? (
            <p className="section-intro">
              <Text value={intro} />
            </p>
          ) : null}
          {link ? (
            <LocalizedLink className="text-link" to={link.to}>
              {link.label}
              <span aria-hidden="true">→</span>
            </LocalizedLink>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
