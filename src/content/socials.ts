/**
 * Canales publicos.
 *
 * TODO(daniela): los handles son provisionales.
 *
 * NO llevan enlace a proposito. Los perfiles reales todavia no estan
 * confirmados, y un enlace a un perfil que no existe se ve peor que no tener
 * enlace: rompe la confianza justo en el bloque de contacto. Cuando esten,
 * se anade `href` al tipo y se vuelven a envolver en un ancla.
 *
 * lucide-react 1.x ya no incluye iconos de marca, asi que cada red se
 * representa con un icono generico coherente con lo que se publica en ella.
 * El nombre va siempre en `label`.
 */
import { Briefcase, Camera, MessageCircle, Music2, Palette } from 'lucide-react'

import type { SocialLink } from '@/types'

export const socials: readonly SocialLink[] = [
  { label: 'Instagram', handle: '@daniela.crea', icon: Camera },
  { label: 'TikTok', handle: '@daniela.crea', icon: Music2 },
  { label: 'Facebook', handle: 'Daniela Jiménez', icon: MessageCircle },
  { label: 'LinkedIn', handle: 'in/danielajimenez', icon: Briefcase },
  { label: 'Behance', handle: 'danielajimenez', icon: Palette },
] as const
