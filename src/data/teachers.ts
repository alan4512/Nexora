import { createContent } from '../i18n/localize'
import en from './en/teachers.json'
import ky from './ky/teachers.json'
import ru from './ru/teachers.json'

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

const source: Teacher[] = ru

export const getTeachers = createContent(source, { ky, en })
