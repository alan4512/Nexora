import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import Text from '../components/Text'
import { getPageContent } from '../data/pages'
import { getTechnologies } from '../data/technologies'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

export default function TechnologiesPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.technologies)

  const page = getPageContent(language).technologies

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="page-section" aria-label={page.listLabel.text}>
        <ul className="info-grid">
          {getTechnologies(language).groups.map((group) => (
            <InfoCard key={group.id} title={group.title}>
              <p className="info-card-text">
                <Text value={group.description} />
              </p>
              <Placeholder />
            </InfoCard>
          ))}
        </ul>
      </section>
    </>
  )
}
