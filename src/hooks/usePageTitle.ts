import { useEffect } from 'react'

const SITE_NAME = 'Nexora'

/** Sets the browser tab title, for example "Учебный план · Nexora". */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : SITE_NAME
  }, [title])
}
