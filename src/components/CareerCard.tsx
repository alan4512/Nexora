import type { CareerPath } from '../data/careers'

type CareerCardProps = {
  path: CareerPath
}

export default function CareerCard({ path }: CareerCardProps) {
  const titleId = `career-${path.id}-title`

  return (
    <li className="career-card">
      <article aria-labelledby={titleId}>
        <h3 className="career-title" id={titleId} lang="en">
          {path.title}
        </h3>
        <p className="career-description">{path.description}</p>

        <h4 className="career-subtitle">Основные обязанности</h4>
        <ul className="check-list">
          {path.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h4 className="career-subtitle">Необходимые навыки</h4>
        <ul className="check-list">
          {path.skills.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h4 className="career-subtitle">Примеры технологий</h4>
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
