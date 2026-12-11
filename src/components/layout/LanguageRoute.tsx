import { useEffect, type ReactNode } from 'react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import { LanguageContext } from '../../i18n/LanguageContext'
import {
  DEFAULT_LANGUAGE,
  getSavedLanguage,
  isLanguage,
  isLanguageLikeSegment,
  localePath,
  type Language,
} from '../../i18n/languages'
import NotFoundPage from '../../pages/NotFoundPage'
import Layout from './Layout'

function LanguageScope({ language, children }: { language: Language; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return <LanguageContext value={language}>{children}</LanguageContext>
}

/** Applies the language-prefix rules of SRS FR-10 to the first path segment. */
export default function LanguageRoute() {
  const { lang = '' } = useParams()
  const { pathname, search, hash } = useLocation()

  if (isLanguage(lang)) {
    return (
      <LanguageScope language={lang}>
        <Layout />
      </LanguageScope>
    )
  }

  if (isLanguageLikeSegment(lang)) {
    return (
      <LanguageScope language={DEFAULT_LANGUAGE}>
        <Layout>
          <NotFoundPage />
        </Layout>
      </LanguageScope>
    )
  }

  return <Navigate replace to={`${localePath(getSavedLanguage(), pathname)}${search}${hash}`} />
}

export function RootRedirect() {
  const { search, hash } = useLocation()
  return <Navigate replace to={`${localePath(getSavedLanguage())}${search}${hash}`} />
}
