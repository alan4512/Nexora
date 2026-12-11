import { createContent, type Localized } from '../i18n/localize'
import en from './en/projects.json'
import ky from './ky/projects.json'
import ru from './ru/projects.json'

export type ProjectCategory = {
  id: string
  name: string
  provisional: boolean
}

export type Project = {
  id: string
  title: string
  description: string
  categoryId: string
  image: string
  imageAlt: string
  demo?: boolean
}

type ProjectsData = {
  categories: ProjectCategory[]
  projects: Project[]
}

const source: ProjectsData = ru

export const getProjectsData = createContent(source, { ky, en })

export function findProjectCategory(
  categories: Localized<ProjectCategory>[],
  id: string,
): Localized<ProjectCategory> | undefined {
  return categories.find((category) => category.id === id)
}
