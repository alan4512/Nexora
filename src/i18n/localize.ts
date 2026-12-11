import { PENDING_TEXT, type Language } from './languages'

/** A content text ready to render: the text, its language and whether it is a fallback (FR-12). */
export type LText = {
  text: string
  lang: Language
  fallback: boolean
  placeholder: boolean
}

type NonTextKey =
  | 'id'
  | 'type'
  | 'date'
  | 'categoryId'
  | 'image'
  | 'photo'
  | 'icon'
  | 'logo'
  | 'url'
  | 'technologies'

const NON_TEXT_KEYS = new Set<string>([
  'id',
  'type',
  'date',
  'categoryId',
  'image',
  'photo',
  'icon',
  'logo',
  'url',
  'technologies',
])

type KeepIfPlain<T> = T extends string | readonly string[] | undefined ? T : Localized<T>

export type Localized<T> = T extends string
  ? LText
  : T extends readonly (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: K extends NonTextKey ? KeepIfPlain<T[K]> : Localized<T[K]> }
      : T

export function isLText(value: unknown): value is LText {
  return (
    typeof value === 'object' &&
    value !== null &&
    'text' in value &&
    'lang' in value &&
    'fallback' in value
  )
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function hasId(value: unknown): value is { id: unknown } {
  return isRecord(value) && 'id' in value
}

function isPlainValue(value: unknown): boolean {
  return (
    typeof value === 'string' ||
    (Array.isArray(value) && value.every((item) => typeof item === 'string'))
  )
}

function isFilled(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== ''
}

function localizeString(source: string, translation: unknown, language: Language): LText {
  if (source === PENDING_TEXT.placeholder) {
    return { text: source, lang: 'ru', fallback: false, placeholder: true }
  }
  if (language === 'ru') {
    return { text: source, lang: 'ru', fallback: false, placeholder: false }
  }
  if (isFilled(translation)) {
    return { text: translation, lang: language, fallback: false, placeholder: false }
  }
  return { text: source, lang: 'ru', fallback: true, placeholder: false }
}

function localizeValue(source: unknown, translation: unknown, language: Language): unknown {
  if (typeof source === 'string') return localizeString(source, translation, language)

  if (Array.isArray(source)) {
    const list = Array.isArray(translation) ? translation : []

    if (source.every(hasId)) {
      return source.map((item) =>
        localizeValue(
          item,
          list.find((candidate) => hasId(candidate) && candidate.id === item.id),
          language,
        ),
      )
    }

    const textListComplete = list.length === source.length && list.every(isFilled)
    return source.map((item, index) =>
      localizeValue(item, textListComplete ? list[index] : undefined, language),
    )
  }

  if (isRecord(source)) {
    const target = isRecord(translation) ? translation : {}
    return Object.fromEntries(
      Object.entries(source).map(([key, value]) => [
        key,
        NON_TEXT_KEYS.has(key) && isPlainValue(value)
          ? value
          : localizeValue(value, target[key], language),
      ]),
    )
  }

  return source
}

/**
 * Creates a reader for one content file: Russian is complete (DR-05),
 * Kyrgyz and English hold only text fields matched by id.
 */
export function createContent<T>(
  source: T,
  translations: Record<Exclude<Language, 'ru'>, unknown>,
): (language: Language) => Localized<T> {
  const cache = new Map<Language, Localized<T>>()

  return (language) => {
    let result = cache.get(language)
    if (!result) {
      const translation = language === 'ru' ? undefined : translations[language]
      result = localizeValue(source, translation, language) as Localized<T>
      cache.set(language, result)
    }
    return result
  }
}

