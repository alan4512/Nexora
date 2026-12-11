import aboutJson from './about.json'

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

export const aboutContent: AboutContent = aboutJson
