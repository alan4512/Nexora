import { createContent } from '../i18n/localize'
import en from './en/about.json'
import ky from './ky/about.json'
import ru from './ru/about.json'

export type AboutItem = {
  id: string
  title: string
  description: string
}

export type SkillGroup = {
  id: string
  title: string
  skills: string[]
}

export type AboutContent = {
  definition: {
    paragraphs: string[]
    principles: AboutItem[]
  }
  engineerTasks: AboutItem[]
  lifecycle: AboutItem[]
  skillGroups: SkillGroup[]
  importance: AboutItem[]
  department: {
    whatStudentsStudy: AboutItem[]
    studyDuration: string
    graduateSkills: AboutItem[]
  }
}

const source: AboutContent = ru

export const getAboutContent = createContent(source, { ky, en })
