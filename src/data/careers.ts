import careersJson from './careers.json'

export type CareerPath = {
  id: string
  title: string
  description: string
  responsibilities: string[]
  skills: string[]
  technologies: string[]
}

export type Partner = {
  id: string
  name: string
  logo?: string
  logoAlt?: string
}

export type Internship = {
  id: string
  title: string
  description: string
}

export type CareersContent = {
  paths: CareerPath[]
  partners: Partner[]
  internships: Internship[]
}

export const careersContent: CareersContent = careersJson
