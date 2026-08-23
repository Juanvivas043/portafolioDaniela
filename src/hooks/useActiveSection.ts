'use client'

import { useEffect, useState } from 'react'

/**
 * Devuelve el id de la seccion visible en pantalla.
 *
 * Usa un `IntersectionObserver` con una banda estrecha centrada en el viewport
 * (`rootMargin`) en lugar de escuchar `scroll`: cero trabajo en el hilo
 * principal mientras el usuario se desplaza.
 *
 * @param ids Ids de las secciones a observar, en orden de aparicion.
 */
export function useActiveSection(ids: readonly string[]) {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null)

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    // Guarda el estado de visibilidad de cada seccion para poder elegir
    // siempre la primera visible en orden del documento, no la ultima que
    // haya disparado el callback.
    const visible = new Set<string>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }

        const firstVisible = ids.find((id) => visible.has(id))
        if (firstVisible) setActiveId(firstVisible)
      },
      {
        // Banda horizontal en el tercio superior-central del viewport.
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [ids])

  return activeId
}
