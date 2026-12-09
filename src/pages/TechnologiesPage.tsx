import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function TechnologiesPage() {
  usePageTitle('Технологии')

  return (
    <>
      <PageIntro
        eyebrow="Технологии"
        title="Языки и инструменты"
        lead="Здесь будут перечислены языки программирования и инструменты, которые изучают на направлении, с коротким пояснением, для чего нужен каждый из них."
      />

      <section className="page-section" aria-label="Технологии">
        <ul className="info-grid">
          <InfoCard title="Языки программирования">
            <Placeholder />
          </InfoCard>
          <InfoCard title="Инструменты">
            <Placeholder />
          </InfoCard>
        </ul>
      </section>
    </>
  )
}
