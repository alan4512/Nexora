import { Link } from 'react-router-dom'
import FaqAccordion from '../components/FaqAccordion'
import FeatureCard from '../components/FeatureCard'
import InfoCard from '../components/InfoCard'
import NewsCard from '../components/NewsCard'
import Placeholder from '../components/Placeholder'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import { faqItems } from '../data/faq'
import { homeContent } from '../data/home'
import { newsItems } from '../data/news'
import { findProjectCategory, projects } from '../data/projects'
import { reasons } from '../data/reasons'
import { technologyGroups } from '../data/technologies'
import { usePageTitle } from '../hooks/usePageTitle'

const LATEST_NEWS_COUNT = 3
const FEATURED_PROJECTS_COUNT = 3

export default function HomePage() {
  usePageTitle()

  const { hero, lifecycle, approach, cta } = homeContent
  const latestNews = newsItems.slice(0, LATEST_NEWS_COUNT)
  const featuredProjects = projects.slice(0, FEATURED_PROJECTS_COUNT)

  return (
    <>
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="hero-title" id="hero-title">
            <span className="hero-brand" translate="no">
              Nexora
            </span>
            <span className="hero-subtitle" lang="en">
              Software Engineering — Engineering College
            </span>
          </h1>
          <p className="hero-tagline">{hero.tagline}</p>
          <p className="hero-description">{hero.description}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/admission">
              Поступить
            </Link>
            <Link className="button button-secondary" to="/curriculum">
              Учебный план
            </Link>
          </div>
        </div>

        <figure className="workflow-figure">
          <figcaption className="workflow-heading">
            <span className="workflow-indicator" aria-hidden="true" />
            {lifecycle.title}
          </figcaption>
          <ol className="workflow-list">
            {lifecycle.stages.map((stage, index) => (
              <li className="workflow-stage" key={stage.id}>
                <span className="stage-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="stage-copy">
                  <span className="stage-title">{stage.title}</span>
                  <span className="stage-detail">{stage.detail}</span>
                </span>
                <span className="stage-node" aria-hidden="true" />
              </li>
            ))}
          </ol>
          <div className="workflow-footer">
            <span className="workflow-footer-line" aria-hidden="true" />
            <span>{lifecycle.footer}</span>
          </div>
        </figure>
      </section>

      <section className="home-section" aria-labelledby="reasons-title">
        <SectionHeading
          id="reasons-title"
          eyebrow="Преимущества направления"
          title="Качество закладывается на каждом этапе."
          intro="Программная инженерия помогает превратить хорошую идею в понятное, надёжное и развиваемое решение."
        />
        <ul className="feature-grid">
          {reasons.map((reason, index) => (
            <FeatureCard
              key={reason.id}
              number={index + 1}
              title={reason.title}
              description={reason.description}
            />
          ))}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="technologies-title">
        <SectionHeading
          id="technologies-title"
          eyebrow="Технологии"
          title="Языки и инструменты"
          intro="Список технологий, которые изучают на направлении, будет опубликован после подтверждения колледжем."
          link={{ to: '/technologies', label: 'Все технологии' }}
        />
        <ul className="info-grid home-grid">
          {technologyGroups.map((group) => (
            <InfoCard key={group.id} title={group.title} headingLevel={3}>
              <p className="info-card-text">{group.description}</p>
              <Placeholder />
            </InfoCard>
          ))}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="projects-title">
        <SectionHeading
          id="projects-title"
          eyebrow="Проекты студентов"
          title="Учебные проекты"
          intro="Пока здесь демонстрационные карточки с меткой «Пример». Настоящие работы появятся после подтверждения авторства."
          link={{ to: '/projects', label: 'Все проекты' }}
        />
        <ul className="info-grid home-grid">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              category={findProjectCategory(project.categoryId)}
              headingLevel={3}
            />
          ))}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="news-title">
        <SectionHeading
          id="news-title"
          eyebrow="Новости и события"
          title="Последние новости"
          link={{ to: '/news', label: 'Все новости' }}
        />
        <ul className="info-grid home-grid">
          {latestNews.map((item) => (
            <NewsCard key={item.id} item={item} headingLevel={3} />
          ))}
        </ul>
      </section>

      <section className="home-section" id="faq" aria-labelledby="faq-title">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Частые вопросы"
          intro="Ответы на вопросы о направлении. Сведения, которые колледж ещё не подтвердил, отмечены как уточняемые."
        />
        <FaqAccordion items={faqItems} />
      </section>

      <section className="approach-section" aria-labelledby="approach-title">
        <p className="eyebrow">{approach.eyebrow}</p>
        <div className="approach-content">
          <h2 className="section-title" id="approach-title">
            {approach.title}
          </h2>
          <p>{approach.text}</p>
        </div>
      </section>

      <section className="home-cta" aria-labelledby="cta-title">
        <div className="home-cta-copy">
          <h2 className="home-cta-title" id="cta-title">
            {cta.title}
          </h2>
          <p>{cta.text}</p>
        </div>
        <div className="home-cta-actions">
          <Link className="button button-primary" to="/about">
            О направлении
          </Link>
          <Link className="button button-secondary" to="/curriculum">
            Учебный план
          </Link>
          <Link className="button button-secondary" to="/admission">
            Поступление
          </Link>
        </div>
      </section>
    </>
  )
}
