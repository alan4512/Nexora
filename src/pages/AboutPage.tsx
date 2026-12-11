import FeatureCard from '../components/FeatureCard'
import InfoCard from '../components/InfoCard'
import LocalizedLink from '../components/LocalizedLink'
import PageIntro from '../components/PageIntro'
import Placeholder from '../components/Placeholder'
import SectionHeading from '../components/SectionHeading'
import Text from '../components/Text'
import { getAboutContent, type AboutItem } from '../data/about'
import { getPageContent } from '../data/pages'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import type { Localized } from '../i18n/localize'
import { useMessages } from '../i18n/messages'

function ItemList({ items }: { items: Localized<AboutItem>[] }) {
  if (items.length === 0) return <Placeholder />

  return (
    <ul className="plain-list">
      {items.map((item) => (
        <li key={item.id}>
          <strong>
            <Text value={item.title} />.
          </strong>{' '}
          <Text value={item.description} />
        </li>
      ))}
    </ul>
  )
}

export default function AboutPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.about)

  const page = getPageContent(language).about
  const { definition, engineerTasks, lifecycle, skillGroups, importance, department } =
    getAboutContent(language)

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="content-section" aria-labelledby="about-definition-title">
        <div className="definition-layout">
          <div>
            <p className="eyebrow">
              <Text value={page.definition.eyebrow} />
            </p>
            <h2 className="section-title" id="about-definition-title">
              <Text value={page.definition.title} />
            </h2>
            <div className="definition-text">
              {definition.paragraphs.map((paragraph) => (
                <p key={paragraph.text}>
                  <Text value={paragraph} />
                </p>
              ))}
            </div>
          </div>
          <aside className="principles-panel" aria-labelledby="about-principles-title">
            <h3 className="principles-title" id="about-principles-title">
              <Text value={page.definition.principlesTitle} />
            </h3>
            <ul className="principles-list">
              {definition.principles.map((principle) => (
                <li key={principle.id}>
                  <span className="principle-marker" aria-hidden="true" />
                  <span>
                    <strong>
                      <Text value={principle.title} />
                    </strong>
                    <span className="principle-text">
                      <Text value={principle.description} />
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="content-section" aria-labelledby="about-tasks-title">
        <SectionHeading id="about-tasks-title" {...page.tasks} />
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
        <SectionHeading id="about-lifecycle-title" {...page.lifecycle} />
        <ol className="lifecycle-steps">
          {lifecycle.map((stage, index) => (
            <li className="lifecycle-step" key={stage.id}>
              <span className="lifecycle-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="lifecycle-title">
                <Text value={stage.title} />
              </h3>
              <p className="lifecycle-text">
                <Text value={stage.description} />
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="content-section" aria-labelledby="about-skills-title">
        <SectionHeading id="about-skills-title" {...page.skills} />
        <ul className="info-grid skill-grid">
          {skillGroups.map((group) => (
            <InfoCard key={group.id} title={group.title} headingLevel={3}>
              <ul className="chip-list">
                {group.skills.map((skill) => (
                  <li className="chip" key={skill.text}>
                    <Text value={skill} />
                  </li>
                ))}
              </ul>
            </InfoCard>
          ))}
        </ul>
      </section>

      <section className="content-section" aria-labelledby="about-importance-title">
        <SectionHeading id="about-importance-title" {...page.importance} />
        <ul className="info-grid home-grid">
          {importance.map((item) => (
            <InfoCard key={item.id} title={item.title} headingLevel={3}>
              <p className="info-card-text">
                <Text value={item.description} />
              </p>
            </InfoCard>
          ))}
        </ul>
      </section>

      <section className="content-section" aria-labelledby="about-department-title">
        <SectionHeading
          id="about-department-title"
          eyebrow={page.department.eyebrow}
          title={page.department.title}
          intro={page.department.intro}
        />
        <ul className="info-grid home-grid">
          <InfoCard title={page.department.whatStudentsStudy} headingLevel={3}>
            <ItemList items={department.whatStudentsStudy} />
          </InfoCard>
          <InfoCard title={page.department.studyDuration} headingLevel={3}>
            <p className={department.studyDuration.placeholder ? 'placeholder' : 'info-card-text'}>
              <Text value={department.studyDuration} />
            </p>
          </InfoCard>
          <InfoCard title={page.department.graduateSkills} headingLevel={3}>
            <ItemList items={department.graduateSkills} />
          </InfoCard>
        </ul>
      </section>

      <section className="page-section page-cta" aria-label={page.cta.label.text}>
        <p>
          <Text value={page.cta.text} />
        </p>
        <div className="page-cta-actions">
          <LocalizedLink className="button button-primary" to="/curriculum">
            {messages.nav.curriculum}
          </LocalizedLink>
          <LocalizedLink className="button button-secondary" to="/careers">
            {messages.nav.careers}
          </LocalizedLink>
        </div>
      </section>
    </>
  )
}
