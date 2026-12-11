import NewsCard from '../components/NewsCard'
import PageIntro from '../components/PageIntro'
import { getNewsItems } from '../data/news'
import { getPageContent } from '../data/pages'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

export default function NewsPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.news)

  const page = getPageContent(language).news

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="page-section" aria-label={page.listLabel.text}>
        <ul className="news-list">
          {getNewsItems(language).map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </ul>
      </section>
    </>
  )
}
