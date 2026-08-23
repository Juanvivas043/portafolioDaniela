/**
 * Canales publicos.
 *
 * TODO(daniela): handles y URLs provisionales. Criticos al sustituir: `href`
 * (debe apuntar al perfil real y existente, un 404 aqui se ve peor que no tener
 * la red) y `handle`, que se muestra tal cual en pantalla.
 *
 * lucide-react 1.x ya no incluye iconos de marca, asi que Instagram, TikTok,
 * LinkedIn y Behance se representan con iconos genericos coherentes con lo que
 * se publica en cada red. El nombre de la red va siempre en `label`.
 */
import { Briefcase, Camera, Music2, Palette } from 'lucide-react'

import type { SocialLink } from '@/types'

export const socials: readonly SocialLink[] = [
  {
    label: 'Instagram',
    handle: '@daniela.crea',
    href: 'https://instagram.com/daniela.crea',
    icon: Camera,
  },
  {
    label: 'TikTok',
    handle: '@daniela.crea',
    href: 'https://tiktok.com/@daniela.crea',
    icon: Music2,
  },
  {
    label: 'LinkedIn',
    handle: 'in/danielajimenez',
    href: 'https://linkedin.com/in/danielajimenez',
    icon: Briefcase,
  },
  {
    label: 'Behance',
    handle: 'danielajimenez',
    href: 'https://behance.net/danielajimenez',
    icon: Palette,
  },
] as const
