import InfoCard from '../components/InfoCard'
import LocalizedLink from '../components/LocalizedLink'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import Text from '../components/Text'
import { getPageContent } from '../data/pages'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

export default function AdmissionPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.admission)

  const page = getPageContent(language).admission

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="page-section" aria-label={page.listLabel.text}>
        <ul className="info-grid">
          {page.sections.map((section) => (
            <InfoCard key={section.id} title={section.title}>
              <Placeholder />
            </InfoCard>
          ))}
        </ul>
      </section>

      <section className="page-section page-cta" aria-label={page.cta.label.text}>
        <p>
          <Text value={page.cta.text} />
        </p>
        <LocalizedLink className="button button-primary" to="/contacts">
          {messages.actions.toContacts}
        </LocalizedLink>
      </section>
    </>
  )
}
