type FeatureCardProps = {
  number: number
  title: string
  description: string
}

/** Numbered card for a short reason or principle. */
export default function FeatureCard({ number, title, description }: FeatureCardProps) {
  return (
    <li className="feature-card">
      <span className="feature-number" aria-hidden="true">
        {String(number).padStart(2, '0')}
      </span>
      <div>
        <h3 className="feature-title">{title}</h3>
        <p className="feature-description">{description}</p>
      </div>
    </li>
  )
}
