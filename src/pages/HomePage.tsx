import FaqAccordion from '../components/FaqAccordion'
import FeatureCard from '../components/FeatureCard'
import InfoCard from '../components/InfoCard'
import LocalizedLink from '../components/LocalizedLink'
import NewsCard from '../components/NewsCard'
import Placeholder from '../components/Placeholder'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import Text from '../components/Text'
import { getFaqItems } from '../data/faq'
import { getHomeContent } from '../data/home'
import { getNewsItems } from '../data/news'
import { getPageContent } from '../data/pages'
import { findProjectCategory, getProjectsData } from '../data/projects'
import { getReasons } from '../data/reasons'
import { getTechnologies } from '../data/technologies'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

const LATEST_NEWS_COUNT = 3
const FEATURED_PROJECTS_COUNT = 3

export default function HomePage() {
  usePageTitle()

  const language = useLanguage()
  const messages = useMessages()
  const page = getPageContent(language).home
  const { hero, lifecycle, approach, cta } = getHomeContent(language)
  const { categories, projects } = getProjectsData(language)
  const latestNews = getNewsItems(language).slice(0, LATEST_NEWS_COUNT)
  const featuredProjects = projects.slice(0, FEATURED_PROJECTS_COUNT)

  return (
    <>
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <Text value={hero.eyebrow} />
          </p>
          <h1 className="hero-title" id="hero-title">
            <span className="hero-brand" translate="no">
              Nexora
            </span>
            <span className="hero-subtitle" lang={language === 'en' ? undefined : 'en'}>
              Software Engineering — Engineering College
            </span>
          </h1>
          <p className="hero-tagline">
            <Text value={hero.tagline} />
          </p>
          <p className="hero-description">
            <Text value={hero.description} />
          </p>
          <div className="hero-actions">
            <LocalizedLink className="button button-primary" to="/admission">
              {messages.actions.apply}
            </LocalizedLink>
            <LocalizedLink className="button button-secondary" to="/curriculum">
              {messages.nav.curriculum}
            </LocalizedLink>
          </div>
        </div>

        <figure className="workflow-figure">
          <figcaption className="workflow-heading">
            <span className="workflow-indicator" aria-hidden="true" />
            <Text value={lifecycle.title} />
          </figcaption>
          <ol className="workflow-list">
            {lifecycle.stages.map((stage, index) => (
              <li className="workflow-stage" key={stage.id}>
                <span className="stage-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="stage-copy">
                  <span className="stage-title">
                    <Text value={stage.title} />
                  </span>
                  <span className="stage-detail">
                    <Text value={stage.detail} />
                  </span>
                </span>
                <span className="stage-node" aria-hidden="true" />
              </li>
            ))}
          </ol>
          <div className="workflow-footer">
            <span className="workflow-footer-line" aria-hidden="true" />
            <span>
              <Text value={lifecycle.footer} />
            </span>
          </div>
        </figure>
      </section>

      <section className="home-section" aria-labelledby="reasons-title">
        <SectionHeading id="reasons-title" {...page.reasons} />
        <ul className="feature-grid">
          {getReasons(language).map((reason, index) => (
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
          {...page.technologies}
          link={{ to: '/technologies', label: messages.actions.allTechnologies }}
        />
        <ul className="info-grid home-grid">
          {getTechnologies(language).groups.map((group) => (
            <InfoCard key={group.id} title={group.title} headingLevel={3}>
              <p className="info-card-text">
                <Text value={group.description} />
              </p>
              <Placeholder />
            </InfoCard>
          ))}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="projects-title">
        <SectionHeading
          id="projects-title"
          {...page.projects}
          link={{ to: '/projects', label: messages.actions.allProjects }}
        />
        <ul className="info-grid home-grid">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              category={findProjectCategory(categories, project.categoryId)}
              headingLevel={3}
            />
          ))}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="news-title">
        <SectionHeading
          id="news-title"
          {...page.news}
          link={{ to: '/news', label: messages.actions.allNews }}
        />
        <ul className="info-grid home-grid">
          {latestNews.map((item) => (
            <NewsCard key={item.id} item={item} headingLevel={3} />
          ))}
        </ul>
      </section>

      <section className="home-section" id="faq" aria-labelledby="faq-title">
        <SectionHeading id="faq-title" {...page.faq} />
        <FaqAccordion items={getFaqItems(language)} />
      </section>

      <section className="approach-section" aria-labelledby="approach-title">
        <p className="eyebrow">
          <Text value={approach.eyebrow} />
        </p>
        <div className="approach-content">
          <h2 className="section-title" id="approach-title">
            <Text value={approach.title} />
          </h2>
          <p>
            <Text value={approach.text} />
          </p>
        </div>
      </section>

      <section className="home-cta" aria-labelledby="cta-title">
        <div className="home-cta-copy">
          <h2 className="home-cta-title" id="cta-title">
            <Text value={cta.title} />
          </h2>
          <p>
            <Text value={cta.text} />
          </p>
        </div>
        <div className="home-cta-actions">
          <LocalizedLink className="button button-primary" to="/about">
            {messages.nav.about}
          </LocalizedLink>
          <LocalizedLink className="button button-secondary" to="/curriculum">
            {messages.nav.curriculum}
          </LocalizedLink>
          <LocalizedLink className="button button-secondary" to="/admission">
            {messages.nav.admission}
          </LocalizedLink>
        </div>
      </section>
    </>
  )
}
