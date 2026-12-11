import faqJson from './faq.json'

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export const faqItems: FaqItem[] = faqJson
