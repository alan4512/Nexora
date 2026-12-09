import { Link } from 'react-router-dom'
import { formatNewsDate, newsTypeLabels, type NewsItem } from '../data/news'
import DemoLabel from './DemoLabel'

type NewsCardProps = {
  item: NewsItem
}

export default function NewsCard({ item }: NewsCardProps) {
  return (
    <li className="news-card">
      <p className="news-meta">
        <span className="news-type">{newsTypeLabels[item.type]}</span>
        <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
        {item.demo ? <DemoLabel /> : null}
      </p>
      <h2 className="news-card-title">
        <Link to={`/news/${item.id}`}>{item.title}</Link>
      </h2>
      <p className="news-summary">{item.summary}</p>
    </li>
  )
}
