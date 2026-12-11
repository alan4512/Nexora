import { useLanguage } from '../i18n/LanguageContext'
import { PENDING_TEXT } from '../i18n/languages'

/** Visible label for demo records that stand in for real content (UX-10, TODO-31). */
export default function DemoLabel() {
  const language = useLanguage()
  return (
    <span className="demo-label" lang={language === 'ru' ? undefined : 'ru'}>
      {PENDING_TEXT.demo}
    </span>
  )
}
