import { Link } from 'react-router-dom'
import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import { usePageTitle } from '../hooks/usePageTitle'

/** The seven sections of the Admission page, in the order of SRS FR-26. */
const admissionSections = [
  'Сроки приёма документов',
  'Требования к поступающим',
  'Необходимые документы',
  'Этапы поступления',
  'Бюджетные и платные места',
  'Стоимость обучения',
  'Контакты приёмной комиссии',
]

export default function AdmissionPage() {
  usePageTitle('Поступление')

  return (
    <>
      <PageIntro
        eyebrow="Поступление"
        title="Как поступить на направление"
        lead="Здесь будет собрана информация о поступлении. Сведения публикуются только после подтверждения приёмной комиссией колледжа. Подать заявление через сайт нельзя."
      />

      <section className="page-section" aria-label="Информация о поступлении">
        <ul className="info-grid">
          {admissionSections.map((title) => (
            <InfoCard key={title} title={title}>
              <Placeholder />
            </InfoCard>
          ))}
        </ul>
      </section>

      <section className="page-section page-cta" aria-label="Остались вопросы">
        <p>Остались вопросы о поступлении?</p>
        <Link className="button button-primary" to="/contacts">
          Перейти к контактам
        </Link>
      </section>
    </>
  )
}
