import technologiesJson from './technologies.json'

export type TechnologyType = 'language' | 'tool'

export type TechnologyGroup = {
  id: TechnologyType
  title: string
  description: string
}

export type Technology = {
  id: string
  name: string
  type: TechnologyType
  icon: string
  iconAlt: string
  purpose: string
}

type TechnologiesData = {
  groups: TechnologyGroup[]
  items: Technology[]
}

const data = technologiesJson as TechnologiesData

export const technologyGroups = data.groups

export function technologiesOfType(type: TechnologyType): Technology[] {
  return data.items.filter((item) => item.type === type)
}
