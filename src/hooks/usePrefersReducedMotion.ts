'use client'

import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY)
  mql.addEventListener('change', onChange)
  return () => mql.removeEventListener('change', onChange)
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

/**
 * En servidor devuelve `false`: el HTML estatico se emite con la animacion
 * "activa" pero en su estado inicial, y la correccion ocurre en la hidratacion
 * antes de que ningun scroll haya podido disparar nada. Devolver `true` haria
 * que el contenido se prerenderizase ya revelado y parpadease al hidratar.
 */
function getServerSnapshot() {
  return false
}

/** `true` si el sistema pide movimiento reducido. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
