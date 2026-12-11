import { Link } from 'react-router-dom'
import CareerCard from '../components/CareerCard'
import InfoCard from '../components/InfoCard'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import SectionHeading from '../components/SectionHeading'
import { careersContent } from '../data/careers'
import { usePageTitle } from '../hooks/usePageTitle'

export default function CareersPage() {
  usePageTitle('Карьера')

  const { paths, partners, internships } = careersContent

  return (
    <>
      <PageIntro
        eyebrow="Карьера"
        title="Куда расти в IT"
        lead="Профессии, в которых применяются знания программной инженерии. Здесь описаны направления в целом: страница не обещает трудоустройство и не описывает конкретные вакансии."
      />

      <section className="content-section" aria-labelledby="careers-paths-title">
        <SectionHeading
          id="careers-paths-title"
          eyebrow="Направления"
          title="Карьерные пути"
          intro="Обязанности и технологии приведены как типичные примеры. В разных компаниях они могут отличаться."
        />
        <ul className="career-grid">
          {paths.map((path) => (
            <CareerCard key={path.id} path={path} />
          ))}
        </ul>
      </section>

      <section className="content-section" aria-labelledby="careers-college-title">
        <SectionHeading
          id="careers-college-title"
          eyebrow="Engineering College"
          title="Партнёры и стажировки"
          intro="Названия компаний и сведения о стажировках публикуются только после подтверждения и разрешения колледжа."
        />
        <ul className="info-grid home-grid">
          <InfoCard title="Компании-партнёры" headingLevel={3}>
            {partners.length === 0 ? (
              <Placeholder />
            ) : (
              <ul className="plain-list">
                {partners.map((partner) => (
                  <li key={partner.id}>{partner.name}</li>
                ))}
              </ul>
            )}
          </InfoCard>
          <InfoCard title="Стажировки" headingLevel={3}>
            {internships.length === 0 ? (
              <Placeholder />
            ) : (
              <ul className="plain-list">
                {internships.map((internship) => (
                  <li key={internship.id}>
                    <strong>{internship.title}.</strong> {internship.description}
                  </li>
                ))}
              </ul>
            )}
          </InfoCard>
        </ul>
      </section>

      <section className="page-section page-cta" aria-label="Дальнейшие шаги">
        <p>Начните с главного — узнайте, что изучают на направлении.</p>
        <div className="page-cta-actions">
          <Link className="button button-primary" to="/curriculum">
            Учебный план
          </Link>
          <Link className="button button-secondary" to="/technologies">
            Технологии
          </Link>
        </div>
      </section>
    </>
  )
}
