import teachersJson from './teachers.json'

export type Teacher = {
  id: string
  name: string
  position: string
  subject: string
  bio: string
  photo: string
  photoAlt: string
  placeholder?: boolean
}

export const teachers: Teacher[] = teachersJson
