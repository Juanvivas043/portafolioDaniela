'use client'

import { useEffect } from 'react'

/**
 * Bloquea el scroll del documento mientras `locked` sea `true`.
 *
 * Mide el ancho real de la scrollbar y lo compensa con `padding-right` para
 * que la pagina no salte lateralmente al abrir el sidebar movil. El estilo
 * vive en `globals.css` bajo `body[data-scroll-locked='true']`.
 */
export function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return

    const { body, documentElement } = document
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth

    body.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`)
    body.dataset.scrollLocked = 'true'

    return () => {
      delete body.dataset.scrollLocked
      body.style.removeProperty('--scrollbar-width')
    }
  }, [locked])
}
