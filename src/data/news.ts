import { createContent, type Localized } from '../i18n/localize'
import { languageOptions, type Language } from '../i18n/languages'
import en from './en/news.json'
import ky from './ky/news.json'
import ru from './ru/news.json'

export type NewsType = 'news' | 'event'

export type NewsItem = {
  id: string
  type: NewsType
  title: string
  /** ISO 8601 date, YYYY-MM-DD */
  date: string
  summary: string
  content: string[]
  /** Demo record shown with the «Пример» label until real content exists. */
  demo?: boolean
}

const source: NewsItem[] = (ru as NewsItem[]).toSorted((a, b) => b.date.localeCompare(a.date))

/** All news and events, newest first. */
export const getNewsItems = createContent(source, { ky, en })

export function findNewsItem(
  language: Language,
  id: string | undefined,
): Localized<NewsItem> | undefined {
  return getNewsItems(language).find((item) => item.id === id)
}

const formatters = new Map<Language, Intl.DateTimeFormat>()

const KYRGYZ_MONTHS = [
  'январь',
  'февраль',
  'март',
  'апрель',
  'май',
  'июнь',
  'июль',
  'август',
  'сентябрь',
  'октябрь',
  'ноябрь',
  'декабрь',
]

/** Some browsers (Chrome) ship no Kyrgyz locale data; this follows the CLDR "ky" long date. */
function formatKyrgyzDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  return `${year}-ж., ${day}-${KYRGYZ_MONTHS[month - 1]}`
}

export function formatNewsDate(isoDate: string, language: Language): string {
  const locale = languageOptions[language].locale
  if (language === 'ky' && Intl.DateTimeFormat.supportedLocalesOf(locale).length === 0) {
    return formatKyrgyzDate(isoDate)
  }

  let formatter = formatters.get(language)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
    formatters.set(language, formatter)
  }
  return formatter.format(new Date(`${isoDate}T00:00:00`))
}
