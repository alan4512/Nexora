import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ProjectsPage() {
  usePageTitle('Проекты студентов')

  return (
    <>
      <PageIntro
        eyebrow="Проекты студентов"
        title="Что создают студенты"
        lead="Здесь появится галерея студенческих проектов с фильтром по категориям. Проекты публикуются только после подтверждения авторства и разрешения на публикацию."
      />

      <section className="page-section" aria-label="Проекты студентов">
        <ul className="info-grid">
          <InfoCard title="Галерея проектов">
            <Placeholder />
          </InfoCard>
        </ul>
      </section>
    </>
  )
}
