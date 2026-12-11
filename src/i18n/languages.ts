export const LANGUAGES = ['ru', 'ky', 'en'] as const

export type Language = (typeof LANGUAGES)[number]

export const DEFAULT_LANGUAGE: Language = 'ru'

export const languageOptions: Record<Language, { label: string; name: string; locale: string }> = {
  ky: { label: 'KG', name: 'Кыргызча', locale: 'ky-KG' },
  ru: { label: 'RU', name: 'Русский', locale: 'ru-RU' },
  en: { label: 'EN', name: 'English', locale: 'en-GB' },
}

export const SWITCHER_ORDER: Language[] = ['ky', 'ru', 'en']

/** Russian texts whose Kyrgyz and English wording is not confirmed yet (SRS TODO-31). */
export const PENDING_TEXT = {
  placeholder: 'Информация уточняется',
  demo: 'Пример',
  translationMissing: 'Перевод пока недоступен',
} as const

const STORAGE_KEY = 'nexora-language'
const TWO_LETTER_CODE = /^[a-z]{2}$/

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value)
}

export function isLanguageLikeSegment(segment: string): boolean {
  return TWO_LETTER_CODE.test(segment)
}

export function getSavedLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return isLanguage(saved) ? saved : DEFAULT_LANGUAGE
  } catch {
    return DEFAULT_LANGUAGE
  }
}

export function saveLanguage(language: Language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); the choice then lasts for the visit only.
  }
}

/** Builds a path in the given language: localePath('en', '/about') → '/en/about'. */
export function localePath(language: Language, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  return clean === '/' ? `/${language}/` : `/${language}${clean}`
}

/** Removes the language segment: '/ru/news/1' → '/news/1', '/ru' → '/'. */
export function stripLanguage(pathname: string): string {
  const rest = pathname.replace(/^\/[^/]+/, '')
  return rest === '' ? '/' : rest
}
