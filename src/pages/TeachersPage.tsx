import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

export default function TeachersPage() {
  usePageTitle('Преподаватели')

  return (
    <>
      <PageIntro
        eyebrow="Преподаватели"
        title="Кто преподаёт на направлении"
        lead="Здесь появятся карточки преподавателей: фото, имя, предмет и краткая биография. Сведения публикуются только после подтверждения колледжем и согласия преподавателей."
      />

      <section className="page-section" aria-label="Преподаватели">
        <ul className="info-grid">
          <InfoCard title="Состав преподавателей">
            <Placeholder />
          </InfoCard>
        </ul>
      </section>
    </>
  )
}
