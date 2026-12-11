import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard'
import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import SectionHeading from '../components/SectionHeading'
import { aboutContent, type AboutItem } from '../data/about'
import { usePageTitle } from '../hooks/usePageTitle'

function ItemList({ items }: { items: AboutItem[] }) {
  if (items.length === 0) return <Placeholder />

  return (
    <ul className="plain-list">
      {items.map((item) => (
        <li key={item.id}>
          <strong>{item.title}.</strong> {item.description}
        </li>
      ))}
    </ul>
  )
}

export default function AboutPage() {
  usePageTitle('О направлении')

  const { definition, engineerTasks, lifecycle, skillGroups, importance, department } = aboutContent

  return (
    <>
      <PageIntro
        eyebrow="О направлении"
        title="Программная инженерия"
        lead="Что это за профессия, чем занимается инженер-программист и почему эта специальность так востребована сегодня."
      />

      <section className="content-section" aria-labelledby="about-definition-title">
        <div className="definition-layout">
          <div>
            <p className="eyebrow">Определение</p>
            <h2 className="section-title" id="about-definition-title">
              Что такое программная инженерия
            </h2>
            <div className="definition-text">
              {definition.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <aside className="principles-panel" aria-labelledby="about-principles-title">
            <h3 className="principles-title" id="about-principles-title">
              Ключевые принципы
            </h3>
            <ul className="principles-list">
              {definition.principles.map((principle) => (
                <li key={principle.id}>
                  <span className="principle-marker" aria-hidden="true" />
                  <span>
                    <strong>{principle.title}</strong>
                    <span className="principle-text">{principle.description}</span>
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="content-section" aria-labelledby="about-tasks-title">
        <SectionHeading
          id="about-tasks-title"
          eyebrow="Профессия"
          title="Чем занимается Software Engineer"
          intro="Инженер-программист участвует во всех этапах создания продукта, а не только пишет код."
        />
        <ul className="feature-grid feature-grid-3">
          {engineerTasks.map((task, index) => (
            <FeatureCard
              key={task.id}
              number={index + 1}
              title={task.title}
              description={task.description}
            />
          ))}
        </ul>
      </section>

      <section className="content-section" aria-labelledby="about-lifecycle-title">
        <SectionHeading
          id="about-lifecycle-title"
          eyebrow="Процесс"
          title="Жизненный цикл разработки ПО"
          intro="Software Development Life Cycle — последовательность этапов, через которые проходит любой программный продукт."
        />
        <ol className="lifecycle-steps">
          {lifecycle.map((stage, index) => (
            <li className="lifecycle-step" key={stage.id}>
              <span className="lifecycle-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="lifecycle-title">{stage.title}</h3>
              <p className="lifecycle-text">{stage.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="content-section" aria-labelledby="about-skills-title">
        <SectionHeading
          id="about-skills-title"
          eyebrow="Навыки"
          title="Что нужно инженеру-программисту"
          intro="Профессия требует сочетания технических знаний и умения работать с людьми."
        />
        <ul className="info-grid skill-grid">
          {skillGroups.map((group) => (
            <InfoCard key={group.id} title={group.title} headingLevel={3}>
              <ul className="chip-list">
                {group.skills.map((skill) => (
                  <li className="chip" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </InfoCard>
          ))}
        </ul>
      </section>

      <section className="content-section" aria-labelledby="about-importance-title">
        <SectionHeading
          id="about-importance-title"
          eyebrow="Значение"
          title="Программная инженерия в современном мире"
        />
        <ul className="info-grid home-grid">
          {importance.map((item) => (
            <InfoCard key={item.id} title={item.title} headingLevel={3}>
              <p className="info-card-text">{item.description}</p>
            </InfoCard>
          ))}
        </ul>
      </section>

      <section className="content-section" aria-labelledby="about-department-title">
        <SectionHeading
          id="about-department-title"
          eyebrow="Engineering College"
          title="Направление в колледже"
          intro="Сведения о направлении публикуются только после подтверждения колледжем."
        />
        <ul className="info-grid home-grid">
          <InfoCard title="Что изучают студенты" headingLevel={3}>
            <ItemList items={department.whatStudentsStudy} />
          </InfoCard>
          <InfoCard title="Срок обучения" headingLevel={3}>
            <Placeholder text={department.studyDuration} />
          </InfoCard>
          <InfoCard title="Навыки выпускников" headingLevel={3}>
            <ItemList items={department.graduateSkills} />
          </InfoCard>
        </ul>
      </section>

      <section className="page-section page-cta" aria-label="Продолжить знакомство">
        <p>Узнайте, как устроено обучение и куда можно расти после него.</p>
        <div className="page-cta-actions">
          <Link className="button button-primary" to="/curriculum">
            Учебный план
          </Link>
          <Link className="button button-secondary" to="/careers">
            Карьера
          </Link>
        </div>
      </section>
    </>
  )
}
