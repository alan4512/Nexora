import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import {
  languageOptions,
  localePath,
  saveLanguage,
  stripLanguage,
  SWITCHER_ORDER,
} from '../../i18n/languages'
import { useMessages } from '../../i18n/messages'

type LanguageSwitcherProps = {
  onSelect?: () => void
}

export default function LanguageSwitcher({ onSelect }: LanguageSwitcherProps) {
  const current = useLanguage()
  const messages = useMessages()
  const { pathname, search, hash } = useLocation()
  const pagePath = stripLanguage(pathname)

  return (
    <nav className="lang-switcher" aria-label={messages.languageSwitcher}>
      <ul className="lang-switcher-list">
        {SWITCHER_ORDER.map((code) => {
          const option = languageOptions[code]
          const isCurrent = code === current
          return (
            <li key={code}>
              <Link
                className={isCurrent ? 'lang-option is-current' : 'lang-option'}
                to={`${localePath(code, pagePath)}${search}${hash}`}
                lang={code}
                hrefLang={code}
                aria-label={option.name}
                aria-current={isCurrent ? 'true' : undefined}
                onClick={() => {
                  saveLanguage(code)
                  onSelect?.()
                }}
              >
                {option.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
