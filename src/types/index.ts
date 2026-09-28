import type { LucideIcon } from 'lucide-react'

/** Entrada de navegacion. Anchor de la home o URL externa. */
export type NavItem = {
  /** Anchor completo (p. ej. `#sobre-mi`) o URL absoluta externa. */
  href: string
  /** Id unico de la seccion o del elemento. */
  id: string
  label: string
  /** `true` si enlaza a una pagina o recurso externo fuera del sitio. */
  external?: boolean
  /** Subitems para menus desplegables. */
  children?: readonly NavItem[]
}

/** Servicio ofrecido. */
export type Service = {
  slug: string
  title: string
  /** Resumen de una linea para la vista colapsada. */
  summary: string
  /** Detalle que se despliega al abrir el item. */
  description: string
  /** Entregables concretos. */
  deliverables: string[]
  /**
   * Destino del enlace del servicio. Hoy apunta a la pagina de «en
   * construcción»; cada servicio tendra la suya propia mas adelante.
   */
  href: string
  icon: LucideIcon
}

/** Imagen del proyecto, ya optimizada y con placeholder de desenfoque. */
export type ProjectImage = {
  src: string
  alt: string
  width: number
  height: number
  /** data URI generado por `npm run media:manifest`. */
  blurDataURL?: string
}

/** Pieza de portafolio. */
export type Project = {
  slug: string
  title: string
  /** Cliente o marca para la que se produjo. */
  client: string
  /** Categoria usada por el filtro del grid. */
  category: ProjectCategory
  year: string
  /** Frase corta que acompana al titulo en el grid. */
  tagline: string
  /** Descripcion larga para la pagina de detalle. */
  description: string
  /** Rol de Daniela en la pieza. */
  role: string[]
  /** Resultados medibles. Opcional: no toda pieza tiene metricas publicas. */
  results?: { label: string; value: string }[]
  cover: ProjectImage
  gallery: ProjectImage[]
  /** Enlace externo a la pieza publicada, si existe. */
  externalUrl?: string
  /** Marca las piezas que aparecen destacadas en la home. */
  featured: boolean
}

export type ProjectCategory =
  | 'Social media'
  | 'Audiovisual'
  | 'Copywriting'
  | 'Campana'
  | 'Branding'

/** Puesto dentro de la trayectoria profesional. */
export type ExperienceItem = {
  company: string
  role: string
  /** Rango legible, p. ej. `2023 — Actualidad`. */
  period: string
  /** Ano de inicio: ordena la lista de forma determinista. */
  startYear: number
  location: string
  description: string
  highlights: string[]
  /** `true` si es el puesto actual. */
  current?: boolean
}

/** Red social o canal de contacto publico. */
export type SocialLink = {
  label: string
  /** Handle mostrado en pantalla, p. ej. `@daniela.crea`. */
  handle: string
  icon: LucideIcon
}

/** Dato duro que se muestra como contador en «Sobre mi». */
export type Stat = {
  value: string
  /** Sufijo separado del valor para poder animar solo el numero. */
  suffix?: string
  label: string
}

/** Paso del proceso de trabajo. */
export type ProcessStep = {
  title: string
  description: string
}
