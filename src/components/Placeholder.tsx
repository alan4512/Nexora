import { useLanguage } from '../i18n/LanguageContext'
import { PENDING_TEXT } from '../i18n/languages'

/** Neutral text shown instead of a fact the college has not confirmed yet (UX-09, TODO-31). */
export default function Placeholder() {
  const language = useLanguage()
  return (
    <p className="placeholder" lang={language === 'ru' ? undefined : 'ru'}>
      {PENDING_TEXT.placeholder}
    </p>
  )
}
