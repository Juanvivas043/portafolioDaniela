/**
 * Servicios que ofrece Daniela (@dajidress).
 *
 * Programa insignia activo: Your Signature Formula.
 * Los demás servicios se incorporarán progresivamente.
 */
import { Sparkles } from 'lucide-react'

import type { Service } from '@/types'

export const services: readonly Service[] = [
  {
    slug: 'your-signature-formula',
    title: 'Your Signature Formula',
    summary:
      'Tu programa de styling de 4 semanas para construir una firma visual única, intencional y estratégica.',
    description:
      'Un programa intensivo y personalizado para transformar tu imagen en tu mejor carta de presentación. A través de la psicología de la moda, la colorimetría aplicada a tu vida real y la curaduría de tu armario, construimos una presencia auténtica y reconocible que hable por ti antes de que digas una sola palabra.',
    href: '/servicios/your-signature-formula',
    deliverables: [
      'Diagnóstico de estilo personal, objetivos de imagen y psicología visual',
      'Paleta de colorimetría aplicada a tu vida real y guía de proporciones',
      'Curaduría de clóset y detox estratégico para estructurar tu armario cápsula',
      'Construcción de tu fórmula visual signature con catálogo de combinaciones',
    ],
    icon: Sparkles,
  },
] as const
