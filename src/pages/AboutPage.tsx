import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function AboutPage() {
  usePageTitle('О направлении')

  return (
    <>
      <PageIntro
        eyebrow="О направлении"
        title="Программная инженерия"
        lead="Здесь будет рассказано, что изучают студенты направления, сколько длится обучение и какие навыки получают выпускники."
      />

      <section className="page-section" aria-label="Сведения о направлении">
        <ul className="info-grid">
          <InfoCard title="Что изучают студенты">
            <Placeholder />
          </InfoCard>
          <InfoCard title="Срок обучения">
            <Placeholder />
          </InfoCard>
          <InfoCard title="Навыки выпускников">
            <Placeholder />
          </InfoCard>
        </ul>
      </section>
    </>
  )
}
