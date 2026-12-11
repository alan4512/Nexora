import { formatNewsDate, type NewsItem } from '../data/news'
import { useLanguage } from '../i18n/LanguageContext'
import type { Localized } from '../i18n/localize'
import { useMessages } from '../i18n/messages'
import DemoLabel from './DemoLabel'
import Heading, { type HeadingLevel } from './Heading'
import LocalizedLink from './LocalizedLink'
import Text from './Text'

type NewsCardProps = {
  item: Localized<NewsItem>
  headingLevel?: HeadingLevel
}

export default function NewsCard({ item, headingLevel = 2 }: NewsCardProps) {
  const language = useLanguage()
  const messages = useMessages()

  return (
    <li className="news-card">
      <p className="news-meta">
        <span className="news-type">{messages.news.types[item.type]}</span>
        <time dateTime={item.date}>{formatNewsDate(item.date, language)}</time>
        {item.demo ? <DemoLabel /> : null}
      </p>
      <Heading level={headingLevel} className="news-card-title">
        <LocalizedLink to={`/news/${item.id}`}>
          <Text value={item.title} />
        </LocalizedLink>
      </Heading>
      <p className="news-summary">
        <Text value={item.summary} />
      </p>
    </li>
  )
}
