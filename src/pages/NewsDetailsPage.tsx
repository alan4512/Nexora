import { Link, useParams } from 'react-router-dom'
import DemoLabel from '../components/DemoLabel'
import PageIntro from '../components/PageIntro'
import { findNewsItem, formatNewsDate, newsTypeLabels } from '../data/news'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NewsDetailsPage() {
  const { id } = useParams()
  const item = findNewsItem(id)
  usePageTitle(item ? item.title : 'Материал не найден')

  if (!item) {
    return (
      <>
        <PageIntro
          eyebrow="Новости и события"
          title="Материал не найден"
          lead="Такой новости или события нет. Возможно, адрес введён с ошибкой."
        />
        <section className="page-section">
          <Link className="back-link" to="/news">
            <span aria-hidden="true">←</span> Все новости и события
          </Link>
        </section>
      </>
    )
  }

  return (
    <article>
      <PageIntro eyebrow={newsTypeLabels[item.type]} title={item.title} />

      <section className="page-section article-body">
        <p className="news-meta">
          <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
          {item.demo ? <DemoLabel /> : null}
        </p>
        {item.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <Link className="back-link" to="/news">
          <span aria-hidden="true">←</span> Все новости и события
        </Link>
      </section>
    </article>
  )
}
