export type NavItem = {
  to: string
  label: string
  /** Match the path exactly (used for Home). */
  end?: boolean
}

/** Main navigation, in the order of SRS Section 5. */
export const navItems: NavItem[] = [
  { to: '/', label: 'Главная', end: true },
  { to: '/about', label: 'О направлении' },
  { to: '/curriculum', label: 'Учебный план' },
  { to: '/technologies', label: 'Технологии' },
  { to: '/teachers', label: 'Преподаватели' },
  { to: '/careers', label: 'Карьера' },
  { to: '/projects', label: 'Проекты студентов' },
  { to: '/news', label: 'Новости и события' },
  { to: '/admission', label: 'Поступление' },
  { to: '/contacts', label: 'Контакты' },
]
