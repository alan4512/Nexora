import type { Messages } from '../../i18n/messages'

export type NavKey = keyof Messages['nav']

export type NavItem = {
  key: NavKey
  to: string
  /** Match the path exactly (used for Home). */
  end?: boolean
}

/** Main navigation, in the order of SRS Section 5. Paths are without the language prefix. */
export const navItems: NavItem[] = [
  { key: 'home', to: '/', end: true },
  { key: 'about', to: '/about' },
  { key: 'curriculum', to: '/curriculum' },
  { key: 'technologies', to: '/technologies' },
  { key: 'teachers', to: '/teachers' },
  { key: 'careers', to: '/careers' },
  { key: 'projects', to: '/projects' },
  { key: 'news', to: '/news' },
  { key: 'admission', to: '/admission' },
  { key: 'contacts', to: '/contacts' },
]
