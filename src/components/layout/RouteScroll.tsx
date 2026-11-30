'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

/** Reinicia entradas de pagina; las anclas y el historial conservan su comportamiento. */
export function RouteScroll() {
  const pathname = usePathname()
  const historyNavigation = useRef(false)
  useEffect(() => {
    const onPopState = () => { historyNavigation.current = true }
    window.addEventListener('popstate', onPopState, true)
    return () => window.removeEventListener('popstate', onPopState, true)
  }, [])
  useLayoutEffect(() => {
    if (historyNavigation.current) { historyNavigation.current = false; return }
    if (window.location.hash) {
      const hash = window.location.hash.slice(1)
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(decodeURIComponent(hash))
        target?.scrollIntoView({ behavior: 'instant', block: 'start' })
      })
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    // Despues de la restauracion del router, antes del siguiente pintado.
    const frame = requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [pathname])
  return null
}
