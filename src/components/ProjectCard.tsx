import type { Project, ProjectCategory } from '../data/projects'
import DemoLabel from './DemoLabel'
import Heading, { type HeadingLevel } from './Heading'

type ProjectCardProps = {
  project: Project
  category?: ProjectCategory
  headingLevel?: HeadingLevel
}

export default function ProjectCard({ project, category, headingLevel = 2 }: ProjectCardProps) {
  return (
    <li className="project-card">
      <img
        className="project-image"
        src={project.image}
        alt={project.imageAlt}
        width={640}
        height={400}
        loading="lazy"
        decoding="async"
      />
      <div className="project-body">
        <p className="project-meta">
          {category ? <span className="tag">{category.name}</span> : null}
          {project.demo ? <DemoLabel /> : null}
        </p>
        <Heading level={headingLevel} className="project-title">
          {project.title}
        </Heading>
        <p className="project-description">{project.description}</p>
      </div>
    </li>
  )
}
