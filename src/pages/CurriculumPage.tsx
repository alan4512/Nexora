import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function CurriculumPage() {
  usePageTitle('Учебный план')

  return (
    <>
      <PageIntro
        eyebrow="Учебный план"
        title="Что изучают по годам обучения"
        lead="Здесь появятся предметы, сгруппированные по курсам и семестрам, и интерактивная дорожная карта обучения."
      />

      <section className="page-section" aria-label="Учебный план">
        <ul className="info-grid">
          <InfoCard title="Предметы по курсам и семестрам">
            <Placeholder />
          </InfoCard>
          <InfoCard title="Дорожная карта обучения">
            <Placeholder />
          </InfoCard>
        </ul>
      </section>
    </>
  )
}
