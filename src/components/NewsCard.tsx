import { Link } from 'react-router-dom'
import { formatNewsDate, newsTypeLabels, type NewsItem } from '../data/news'
import DemoLabel from './DemoLabel'
import Heading, { type HeadingLevel } from './Heading'

type NewsCardProps = {
  item: NewsItem
  headingLevel?: HeadingLevel
}

export default function NewsCard({ item, headingLevel = 2 }: NewsCardProps) {
  return (
    <li className="news-card">
      <p className="news-meta">
        <span className="news-type">{newsTypeLabels[item.type]}</span>
        <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
        {item.demo ? <DemoLabel /> : null}
      </p>
      <Heading level={headingLevel} className="news-card-title">
        <Link to={`/news/${item.id}`}>{item.title}</Link>
      </Heading>
      <p className="news-summary">{item.summary}</p>
    </li>
  )
}
