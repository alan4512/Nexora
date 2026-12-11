import { useLanguage } from './LanguageContext'
import type { Language } from './languages'
import en from './messages/en.json'
import ky from './messages/ky.json'
import ru from './messages/ru.json'

export type Messages = typeof ru

type PartialMessages<T> = { [K in keyof T]?: T[K] extends string ? string : PartialMessages<T[K]> }

const translations: Record<Language, PartialMessages<Messages>> = { ru, ky, en }

function withFallback<T extends object>(source: T, translation: PartialMessages<T> | undefined): T {
  const result: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(source)) {
    const translated = translation?.[key as keyof T]
    if (typeof value === 'string') {
      result[key] = typeof translated === 'string' && translated.trim() !== '' ? translated : value
    } else {
      result[key] = withFallback(value as object, translated as PartialMessages<object> | undefined)
    }
  }
  return result as T
}

const cache = new Map<Language, Messages>()

export function getMessages(language: Language): Messages {
  let messages = cache.get(language)
  if (!messages) {
    messages = withFallback(ru, translations[language])
    cache.set(language, messages)
  }
  return messages
}

export function useMessages(): Messages {
  return getMessages(useLanguage())
}

export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in values ? String(values[name]) : match,
  )
}
