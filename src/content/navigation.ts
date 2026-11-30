import { featuredServices, workCategories } from '@/content/services'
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
  {
    id: 'servicios',
    href: '#servicios',
    label: 'Servicios',
    children: featuredServices.map(({ slug, href, title }) => ({ id: slug, href, label: title })),
  },
  { id: 'works', href: '/works', label: 'Works', children: workCategories.map(({ slug, href, title }) => ({ id: slug, href, label: title })) },
  { id: 'trayectoria', href: '#trayectoria', label: 'Trayectoria' },
  {
    id: 'media-kit',
    href: 'https://dajidress.my.canva.site/media-kit-dajidress',
    label: 'Media Kit',
    external: true,
  },
  { id: 'contacto', href: '#contacto', label: 'Contacto' },
] as const

/** Ids de secciones en la home (solo las que existen en el DOM), para `useActiveSection`. */
export const sectionIds = navItems
  .filter((item) => item.href.startsWith('#'))
  .map((item) => item.id)
