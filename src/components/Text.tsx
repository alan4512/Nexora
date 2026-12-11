import type { ReactNode } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { PENDING_TEXT } from '../i18n/languages'
import { isLText, type LText } from '../i18n/localize'

export type Content = ReactNode | LText

type TextProps = {
  value: Content
}

/** Renders a content text; a missing translation shows the Russian text with a note (FR-12). */
export default function Text({ value }: TextProps) {
  const language = useLanguage()

  if (!isLText(value)) return <>{value}</>
  if (value.lang === language) return <>{value.text}</>

  return (
    <>
      <span lang={value.lang}>{value.text}</span>
      {value.fallback ? (
        <>
          {' '}
          <span className="translation-note" lang="ru">
            {PENDING_TEXT.translationMissing}
          </span>
        </>
      ) : null}
    </>
  )
}
