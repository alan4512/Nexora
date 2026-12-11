import { useParams } from 'react-router-dom'
import DemoLabel from '../components/DemoLabel'
import LocalizedLink from '../components/LocalizedLink'
import PageIntro from '../components/PageIntro'
import Text from '../components/Text'
import { findNewsItem, formatNewsDate } from '../data/news'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

export default function NewsDetailsPage() {
  const { id } = useParams()
  const language = useLanguage()
  const messages = useMessages()
  const item = findNewsItem(language, id)
  usePageTitle(item ? item.title.text : messages.news.notFoundTitle)

  const backLink = (
    <LocalizedLink className="back-link" to="/news">
      <span aria-hidden="true">←</span> {messages.actions.backToNews}
    </LocalizedLink>
  )

  if (!item) {
    return (
      <>
        <PageIntro
          eyebrow={messages.nav.news}
          title={messages.news.notFoundTitle}
          lead={messages.news.notFoundLead}
        />
        <section className="page-section">{backLink}</section>
      </>
    )
  }

  return (
    <article>
      <PageIntro eyebrow={messages.news.types[item.type]} title={item.title} />

      <section className="page-section article-body">
        <p className="news-meta">
          <time dateTime={item.date}>{formatNewsDate(item.date, language)}</time>
          {item.demo ? <DemoLabel /> : null}
        </p>
        {item.content.map((paragraph) => (
          <p key={paragraph.text}>
            <Text value={paragraph} />
          </p>
        ))}
        {backLink}
      </section>
    </article>
  )
}
