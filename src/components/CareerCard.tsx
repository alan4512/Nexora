import type { CareerPath } from '../data/careers'
import type { Localized } from '../i18n/localize'
import { useMessages } from '../i18n/messages'
import Text from './Text'

type CareerCardProps = {
  path: Localized<CareerPath>
}

export default function CareerCard({ path }: CareerCardProps) {
  const messages = useMessages()
  const titleId = `career-${path.id}-title`

  return (
    <li className="career-card">
      <article aria-labelledby={titleId}>
        <h3 className="career-title" id={titleId} lang="en">
          {path.title.text}
        </h3>
        <p className="career-description">
          <Text value={path.description} />
        </p>

        <h4 className="career-subtitle">{messages.careers.responsibilities}</h4>
        <ul className="check-list">
          {path.responsibilities.map((item) => (
            <li key={item.text}>
              <Text value={item} />
            </li>
          ))}
        </ul>

        <h4 className="career-subtitle">{messages.careers.skills}</h4>
        <ul className="check-list">
          {path.skills.map((item) => (
            <li key={item.text}>
              <Text value={item} />
            </li>
          ))}
        </ul>

        <h4 className="career-subtitle">{messages.careers.technologies}</h4>
        <ul className="chip-list">
          {path.technologies.map((item) => (
            <li className="chip chip-tech" key={item} lang="en">
              {item}
            </li>
          ))}
        </ul>
      </article>
    </li>
  )
}
