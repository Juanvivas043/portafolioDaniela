/**
 * Servicios que ofrece Daniela.
 *
 * TODO(daniela): contenido provisional, sustituir por los servicios reales.
 * Criticos: `title` y `summary` (se leen en el listado), `deliverables` (deben
 * ser entregables que realmente factures) y `description`. El `slug` se usa
 * como ancla e id de acordeon: si lo cambias, revisa que siga sin tildes.
 */
import { Clapperboard, Grid2x2, Megaphone, PenLine, Sparkles } from 'lucide-react'

import type { Service } from '@/types'

export const services: readonly Service[] = [
  {
    slug: 'estrategia-de-contenido',
    title: 'Estrategia de contenido',
    summary: 'Un plan editorial con criterio, no un calendario lleno por llenar.',
    description:
      'Empiezo auditando lo que la marca ya publicó y qué funcionó de verdad, no lo que se supone que debería funcionar. De ahí sale un mapa de temas, formatos y frecuencia realista para el equipo que va a ejecutarlo. Cada mes reviso métricas y ajusto el plan en lugar de repetirlo.',
    href: '/en-construccion',
    deliverables: [
      'Auditoría de las últimas 90 publicaciones con lectura de qué sostuvo el alcance',
      'Calendario editorial trimestral por pilar de contenido y formato',
      'Documento de tono y referencias visuales para quien produzca',
      'Reporte mensual con tres decisiones concretas para el mes siguiente',
    ],
    icon: Sparkles,
  },
  {
    slug: 'produccion-audiovisual',
    title: 'Producción audiovisual',
    summary: 'De la idea al máster entregado, con equipo chico y rodaje ordenado.',
    description:
      'Trabajo con equipos reducidos: yo dirijo, hay cámara y sonido, y a veces nada más. Llego al set con guion técnico y plan de rodaje cerrado, así que el día se va en grabar y no en decidir. Entrego el corte final con corrección de color, subtítulos quemados y los recortes verticales que pida el plan.',
    href: '/en-construccion',
    deliverables: [
      'Guion técnico, plan de rodaje y lista de planos antes del set',
      'Dirección en set y supervisión de continuidad',
      'Máster horizontal con color y mezcla de audio',
      'Recortes verticales de 15, 30 y 60 segundos con subtítulos',
    ],
    icon: Clapperboard,
  },
  {
    slug: 'social-media',
    title: 'Social media',
    summary: 'Publicaciones que sostienen una conversación, no que rellenan una grilla.',
    description:
      'Produzco y publico series recurrentes en lugar de piezas sueltas: un formato que la audiencia reconoce y espera. Escribo los copys, armo los cortes verticales y respondo comentarios la primera hora, que es cuando importa. Reviso los números semanalmente para saber qué formato retirar.',
    href: '/en-construccion',
    deliverables: [
      'Series recurrentes de 8 a 12 piezas por mes, listas para publicar',
      'Copys, hashtags y texto en pantalla por pieza',
      'Programación en el gestor del cliente y moderación de la primera hora',
      'Tablero semanal de retención, guardados y compartidos',
    ],
    icon: Grid2x2,
  },
  {
    slug: 'copywriting-y-guion',
    title: 'Copywriting y guion',
    summary: 'Textos que suenan a la marca hablando, no a un comunicado.',
    description:
      'Escribo guiones para video corto, textos de campaña y las piezas largas que sostienen una web. Antes de escribir hago entrevistas al equipo del cliente: la voz de una marca suele estar en cómo su gente explica el producto en voz alta. Entrego siempre dos versiones con criterio distinto para que la decisión sea real.',
    href: '/en-construccion',
    deliverables: [
      'Guiones de video corto con marca de tiempo y notas de intención',
      'Manual de voz con reglas de sí y no, y ejemplos reparados',
      'Textos de landing, email y anuncio en dos versiones comparables',
      'Banco de titulares y ganchos por campaña',
    ],
    icon: PenLine,
  },
  {
    slug: 'direccion-creativa',
    title: 'Dirección creativa',
    summary: 'El concepto que amarra la campaña y sobrevive a la ejecución.',
    description:
      'Tomo el brief de marketing y lo convierto en una idea que se puede rodar, escribir y pautar sin deformarse. Armo el universo visual y verbal, y luego acompaño a fotografía, edición y pauta para que lo que se publica se parezca a lo que se aprobó. Cuando hay varios proveedores, soy el punto donde el criterio no se diluye.',
    href: '/en-construccion',
    deliverables: [
      'Concepto de campaña con territorio visual y verbal en un documento corto',
      'Tableros de referencia por pieza y por canal',
      'Revisión creativa de cada entrega antes de que salga a pauta',
      'Cierre con lo que se aprendió y qué conservar para la siguiente',
    ],
    icon: Megaphone,
  },
] as const
