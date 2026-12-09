import newsJson from './news.json'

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

export const newsTypeLabels: Record<NewsType, string> = {
  news: 'Новость',
  event: 'Событие',
}

/** All news and events, newest first. */
export const newsItems: NewsItem[] = (newsJson as NewsItem[]).toSorted((a, b) =>
  b.date.localeCompare(a.date),
)

export function findNewsItem(id: string | undefined): NewsItem | undefined {
  return newsItems.find((item) => item.id === id)
}

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function formatNewsDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00`))
}
