import { useEffect, useState } from 'react'
import { useMessages } from '../../i18n/messages'

function isScrolledPastFirstScreen() {
  return window.scrollY > window.innerHeight
}

/** Appears after scrolling more than one screen height (SRS FR-08). */
export default function BackToTop() {
  const messages = useMessages()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    function update() {
      setIsVisible(isScrolledPastFirstScreen())
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function scrollToTop() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }

  return (
    <button
      className={isVisible ? 'back-to-top is-visible' : 'back-to-top'}
      type="button"
      aria-label={messages.backToTop}
      title={messages.backToTop}
      onClick={scrollToTop}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
        <path
          d="M12 19V5M5.5 11.5 12 5l6.5 6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
