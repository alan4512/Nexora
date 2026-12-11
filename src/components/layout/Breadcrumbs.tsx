import { useLocation } from 'react-router-dom'
import { findNewsItem } from '../../data/news'
import { useLanguage } from '../../i18n/LanguageContext'
import { stripLanguage } from '../../i18n/languages'
import { useMessages } from '../../i18n/messages'
import LocalizedLink from '../LocalizedLink'
import Text, { type Content } from '../Text'
import { navItems } from './navigation'

type Crumb = {
  key: string
  label: Content
  to?: string
}

function useCrumbs(): Crumb[] | null {
  const { pathname } = useLocation()
  const language = useLanguage()
  const messages = useMessages()
  const segments = stripLanguage(pathname).split('/').filter(Boolean)

  if (segments.length === 0 || segments.length > 2) return null

  const section = navItems.find((item) => item.to === `/${segments[0]}`)
  if (!section) return null

  const home: Crumb = { key: 'home', label: messages.nav.home, to: '/' }
  const sectionLabel = messages.nav[section.key]

  if (segments.length === 1) {
    return [home, { key: section.key, label: sectionLabel }]
  }

  if (section.key !== 'news') return null

  const item = findNewsItem(language, segments[1])
  return [
    home,
    { key: section.key, label: sectionLabel, to: section.to },
    { key: 'item', label: item ? item.title : messages.news.notFoundTitle },
  ]
}

/** Path from Home to the current page (SRS FR-07). Not shown on Home and 404. */
export default function Breadcrumbs() {
  const messages = useMessages()
  const crumbs = useCrumbs()

  if (!crumbs) return null

  return (
    <nav className="breadcrumbs" aria-label={messages.breadcrumbs}>
      <ol className="breadcrumbs-list">
        {crumbs.map((crumb) => (
          <li className="breadcrumbs-item" key={crumb.key}>
            {crumb.to ? (
              <LocalizedLink className="breadcrumbs-link" to={crumb.to}>
                <Text value={crumb.label} />
              </LocalizedLink>
            ) : (
              <span className="breadcrumbs-current" aria-current="page">
                <Text value={crumb.label} />
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
