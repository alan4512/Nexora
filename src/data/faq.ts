import { createContent } from '../i18n/localize'
import en from './en/faq.json'
import ky from './ky/faq.json'
import ru from './ru/faq.json'

export type FaqItem = {
  id: string
  question: string
  answer: string
}

const source: FaqItem[] = ru

export const getFaqItems = createContent(source, { ky, en })
