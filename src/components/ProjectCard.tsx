import type { Project, ProjectCategory } from '../data/projects'
import type { Localized } from '../i18n/localize'
import DemoLabel from './DemoLabel'
import Heading, { type HeadingLevel } from './Heading'
import Text from './Text'

type ProjectCardProps = {
  project: Localized<Project>
  category?: Localized<ProjectCategory>
  headingLevel?: HeadingLevel
}

export default function ProjectCard({ project, category, headingLevel = 2 }: ProjectCardProps) {
  return (
    <li className="project-card">
      <img
        className="project-image"
        src={project.image}
        alt={project.imageAlt.text}
        lang={project.imageAlt.lang}
        width={640}
        height={400}
        loading="lazy"
        decoding="async"
      />
      <div className="project-body">
        <p className="project-meta">
          {category ? (
            <span className="tag">
              <Text value={category.name} />
            </span>
          ) : null}
          {project.demo ? <DemoLabel /> : null}
        </p>
        <Heading level={headingLevel} className="project-title">
          <Text value={project.title} />
        </Heading>
        <p className="project-description">
          <Text value={project.description} />
        </p>
      </div>
    </li>
  )
}
