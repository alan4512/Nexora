import { Link } from 'react-router-dom'
import CurriculumRoadmap from '../components/CurriculumRoadmap'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import { curriculumStructure, curriculumYears } from '../data/curriculum'
import { usePageTitle } from '../hooks/usePageTitle'

export default function CurriculumPage() {
  usePageTitle('Учебный план')

  return (
    <>
      <PageIntro
        eyebrow="Учебный план"
        title="Что изучают по курсам"
        lead="Интерактивная дорожная карта обучения: выберите курс, чтобы увидеть его этапы и дисциплины по семестрам. Официальный учебный план пока не опубликован, поэтому карточки дисциплин — демонстрационные и отмечены меткой «Пример»."
      />

      <section className="content-section" aria-labelledby="curriculum-structure-title">
        <SectionHeading
          id="curriculum-structure-title"
          eyebrow="Структура"
          title="Как устроено обучение"
          intro="Учебный план строится по уровням: от курса к семестру и от семестра к отдельным дисциплинам. Общая продолжительность обучения уточняется."
        />
        <ol className="structure-flow">
          {curriculumStructure.map((level, index) => (
            <li className="structure-step" key={level.id}>
              <span className="structure-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="structure-title">{level.title}</h3>
              <p className="structure-text">{level.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="content-section" aria-labelledby="roadmap-title">
        <SectionHeading
          id="roadmap-title"
          eyebrow="Дорожная карта"
          title="Обучение по курсам"
          intro="Переключайте курсы, чтобы посмотреть этапы года и дисциплины каждого семестра."
        />
        <CurriculumRoadmap years={curriculumYears} />
      </section>

      <section className="page-section page-cta" aria-label="Дальнейшие шаги">
        <p>Хотите узнать, какие технологии используются в обучении?</p>
        <div className="page-cta-actions">
          <Link className="button button-primary" to="/technologies">
            Технологии
          </Link>
          <Link className="button button-secondary" to="/admission">
            Поступление
          </Link>
        </div>
      </section>
    </>
  )
}
