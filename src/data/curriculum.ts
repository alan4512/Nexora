import curriculumJson from './curriculum.json'
import roadmapJson from './roadmap.json'

export type Subject = {
  id: string
  name: string
  description?: string
  demo?: boolean
}

export type Semester = {
  id: string
  number: number
  subjects: Subject[]
}

export type AcademicYear = {
  id: string
  year: number
  semesters: Semester[]
}

export type RoadmapItem = {
  id: string
  title: string
  description: string
  demo?: boolean
}

export type RoadmapYear = {
  id: string
  year: number
  title: string
  items: RoadmapItem[]
}

export type CurriculumYear = RoadmapYear & {
  semesters: Semester[]
}

export type StructureLevel = {
  id: string
  title: string
  description: string
}

export const curriculumStructure: StructureLevel[] = [
  {
    id: 'year',
    title: 'Курс',
    description: 'Учебный год. Каждый курс решает свои задачи и опирается на предыдущий.',
  },
  {
    id: 'semester',
    title: 'Семестр',
    description: 'Часть учебного года, в которой изучается определённый набор дисциплин.',
  },
  {
    id: 'subject',
    title: 'Дисциплина',
    description: 'Отдельный предмет с собственными темами, практикой и формой проверки знаний.',
  },
]

const academicYears: AcademicYear[] = curriculumJson
const roadmapYears: RoadmapYear[] = roadmapJson

export const curriculumYears: CurriculumYear[] = roadmapYears.map((roadmapYear) => ({
  ...roadmapYear,
  semesters: academicYears.find((item) => item.year === roadmapYear.year)?.semesters ?? [],
}))
