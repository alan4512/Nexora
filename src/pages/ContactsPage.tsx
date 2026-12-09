import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ContactsPage() {
  usePageTitle('Контакты')

  return (
    <>
      <PageIntro
        eyebrow="Контакты"
        title="Как связаться с колледжем"
        lead="Адрес, карта и другие контактные данные появятся после подтверждения колледжем."
      />

      <section className="page-section" aria-label="Контактные данные">
        <ul className="info-grid">
          <InfoCard title="Адрес">
            <Placeholder />
          </InfoCard>
          <InfoCard title="Карта">
            <div className="map-placeholder" role="img" aria-label="Карта: расположение уточняется">
              <Placeholder />
            </div>
          </InfoCard>
        </ul>
      </section>
    </>
  )
}
