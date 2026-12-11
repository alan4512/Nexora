import { createContent } from '../i18n/localize'
import en from './en/technologies.json'
import ky from './ky/technologies.json'
import ru from './ru/technologies.json'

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

const source = ru as TechnologiesData

export const getTechnologies = createContent(source, { ky, en })
