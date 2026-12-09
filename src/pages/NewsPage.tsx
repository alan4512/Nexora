import NewsCard from '../components/NewsCard'
import PageIntro from '../components/PageIntro'
import { newsItems } from '../data/news'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NewsPage() {
  usePageTitle('Новости и события')

  return (
    <>
      <PageIntro
        eyebrow="Новости и события"
        title="Жизнь направления"
        lead="Новости и мероприятия направления. Пока здесь только демонстрационные записи с меткой «Пример» — настоящие материалы появятся после подтверждения колледжем."
      />

      <section className="page-section" aria-label="Список новостей и событий">
        <ul className="news-list">
          {newsItems.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </ul>
      </section>
    </>
  )
}
