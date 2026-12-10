import projectsJson from './projects.json'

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

const data: ProjectsData = projectsJson

export const projectCategories = data.categories
export const projects = data.projects

export function findProjectCategory(id: string): ProjectCategory | undefined {
  return projectCategories.find((category) => category.id === id)
}
