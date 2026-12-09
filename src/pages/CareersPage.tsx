import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function CareersPage() {
  usePageTitle('Карьера')

  return (
    <>
      <PageIntro
        eyebrow="Карьера"
        title="Перспективы выпускников"
        lead="Здесь будет рассказано о карьерных путях выпускников, компаниях-партнёрах и стажировках."
      />

      <section className="page-section" aria-label="Карьера выпускников">
        <ul className="info-grid">
          <InfoCard title="Карьерные пути">
            <Placeholder />
          </InfoCard>
          <InfoCard title="Компании-партнёры">
            <Placeholder />
          </InfoCard>
          <InfoCard title="Стажировки">
            <Placeholder />
          </InfoCard>
        </ul>
      </section>
    </>
  )
}
