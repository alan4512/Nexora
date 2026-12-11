import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import TeacherCard from '../components/TeacherCard'
import { teachers } from '../data/teachers'
import { usePageTitle } from '../hooks/usePageTitle'

export default function TeachersPage() {
  usePageTitle('Преподаватели')

  return (
    <>
      <PageIntro
        eyebrow="Преподаватели"
        title="Кто преподаёт на направлении"
        lead="Карточки преподавателей: фотография, имя, должность, специализация и краткая биография. Сведения публикуются только после подтверждения колледжем и согласия преподавателей."
      />

      <section className="page-section" aria-label="Карточки преподавателей">
        <p className="section-note">
          Пока здесь показаны карточки-заполнители. Их количество не отражает реальный состав
          преподавателей.
        </p>
        <ul className="info-grid teacher-grid">
          {teachers.map((teacher) => (
            <TeacherCard key={teacher.id} teacher={teacher} />
          ))}
        </ul>
      </section>

      <section className="page-section page-cta" aria-label="Связаться с колледжем">
        <p>Хотите узнать больше о преподавателях направления?</p>
        <Link className="button button-primary" to="/contacts">
          Перейти к контактам
        </Link>
      </section>
    </>
  )
}
