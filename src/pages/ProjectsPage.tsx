import PageIntro from '../components/PageIntro'
import ProjectCard from '../components/ProjectCard'
import { findProjectCategory, projects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ProjectsPage() {
  usePageTitle('Проекты студентов')

  return (
    <>
      <PageIntro
        eyebrow="Проекты студентов"
        title="Что создают студенты"
        lead="Галерея студенческих проектов. Пока здесь демонстрационные карточки с меткой «Пример»: настоящие проекты публикуются только после подтверждения авторства и разрешения на публикацию."
      />

      <section className="page-section" aria-label="Галерея проектов">
        <p className="section-note">Категории предварительные.</p>
        <ul className="info-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              category={findProjectCategory(project.categoryId)}
            />
          ))}
        </ul>
      </section>
    </>
  )
}
