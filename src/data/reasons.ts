import { createContent } from '../i18n/localize'
import en from './en/reasons.json'
import ky from './ky/reasons.json'
import ru from './ru/reasons.json'

export type Reason = {
  id: string
  title: string
  description: string
}

const source: Reason[] = ru

export const getReasons = createContent(source, { ky, en })
