import type { NavItem } from '@/types'

/**
 * Orden de las secciones de la home.
 *
 * Es la unica fuente de verdad: la navegacion de escritorio, el sidebar movil,
 * el indicador de seccion activa y el footer derivan todos de esta lista, asi
 * que reordenar aqui reordena el sitio entero.
 */
export const navItems: readonly NavItem[] = [
  { id: 'inicio', href: '#inicio', label: 'Inicio' },
  { id: 'sobre-mi', href: '#sobre-mi', label: 'Sobre mí' },
  { id: 'servicios', href: '#servicios', label: 'Servicios' },
  { id: 'portfolio', href: '#portfolio', label: 'Portfolio' },
  { id: 'trayectoria', href: '#trayectoria', label: 'Trayectoria' },
  { id: 'contacto', href: '#contacto', label: 'Contacto' },
] as const

/** Ids en orden de documento, para `useActiveSection`. */
export const sectionIds = navItems.map((item) => item.id)
