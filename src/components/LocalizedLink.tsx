import { Link, type LinkProps } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { localePath } from '../i18n/languages'

type LocalizedLinkProps = Omit<LinkProps, 'to'> & {
  to: string
}

/** A router link that keeps the current language prefix: '/about' → '/ky/about'. */
export default function LocalizedLink({ to, ...props }: LocalizedLinkProps) {
  const language = useLanguage()
  return <Link to={localePath(language, to)} {...props} />
}
