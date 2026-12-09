import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navItems } from './navigation'

export default function Header() {
  const { pathname } = useLocation()
  // The menu is open only for the page where it was opened,
  // so it closes by itself after any route change (including Back/Forward).
  const [openedOnPath, setOpenedOnPath] = useState<string | null>(null)
  const isMenuOpen = openedOnPath === pathname
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenedOnPath(null)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  function closeMenu() {
    setOpenedOnPath(null)
  }

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Nexora — главная" onClick={closeMenu}>
        <span className="brand-mark" aria-hidden="true">
          <span />
        </span>
        <span translate="no">Nexora</span>
      </Link>

      <span className="course-label">Software Engineering</span>

      <button
        ref={toggleRef}
        className="menu-toggle"
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="site-navigation"
        aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
        onClick={() => setOpenedOnPath(isMenuOpen ? null : pathname)}
      >
        <span className="menu-toggle-bar" aria-hidden="true" />
        <span className="menu-toggle-bar" aria-hidden="true" />
        <span className="menu-toggle-bar" aria-hidden="true" />
      </button>

      <nav
        id="site-navigation"
        className={isMenuOpen ? 'site-nav is-open' : 'site-nav'}
        aria-label="Основная навигация"
      >
        <ul className="site-nav-list">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} onClick={closeMenu}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
