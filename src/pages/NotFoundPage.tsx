import LocalizedLink from '../components/LocalizedLink'
import PageIntro from '../components/PageIntro'
import { usePageTitle } from '../hooks/usePageTitle'
import { useMessages } from '../i18n/messages'

export default function NotFoundPage() {
  const messages = useMessages()
  usePageTitle(messages.notFound.title)

  return (
    <>
      <PageIntro
        eyebrow={messages.notFound.eyebrow}
        title={messages.notFound.title}
        lead={messages.notFound.lead}
      />
      <section className="page-section">
        <LocalizedLink className="button button-primary" to="/">
          {messages.actions.toHome}
        </LocalizedLink>
      </section>
    </>
  )
}
