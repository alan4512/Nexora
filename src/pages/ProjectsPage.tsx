import PageIntro from '../components/PageIntro'
import ProjectCard from '../components/ProjectCard'
import { getPageContent } from '../data/pages'
import { findProjectCategory, getProjectsData } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { useMessages } from '../i18n/messages'

export default function ProjectsPage() {
  const language = useLanguage()
  const messages = useMessages()
  usePageTitle(messages.nav.projects)

  const page = getPageContent(language).projects
  const { categories, projects } = getProjectsData(language)

  return (
    <>
      <PageIntro {...page.intro} />

      <section className="page-section" aria-label={page.listLabel.text}>
        <p className="section-note">{messages.projects.provisional}</p>
        <ul className="info-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              category={findProjectCategory(categories, project.categoryId)}
            />
          ))}
        </ul>
      </section>
    </>
  )
}
