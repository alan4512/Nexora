import LocalizedLink from '../components/LocalizedLink'
import PageIntro from '../components/PageIntro'
import TeacherCard from '../components/TeacherCard'
import Text from '../components/Text'
import { getPageContent } from '../data/pages'
import { getTeachers } from '../data/teachers'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

export default function TeachersPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.teachers)

  const page = getPageContent(language).teachers

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="page-section" aria-label={page.listLabel.text}>
        <p className="section-note">
          <Text value={page.note} />
        </p>
        <ul className="info-grid teacher-grid">
          {getTeachers(language).map((teacher) => (
            <TeacherCard key={teacher.id} teacher={teacher} />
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
