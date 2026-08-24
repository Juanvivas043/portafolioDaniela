/**
 * Las disciplinas del portafolio.
 *
 * TODO(daniela): revisar los textos. Son provisionales, como el resto de
 * `src/content/`.
 *
 * La home lista CATEGORIAS, no proyectos sueltos. Cada una tendra su propia
 * pagina con los trabajos de esa disciplina; mientras tanto `href` apunta a la
 * pagina de «en construcción». Cuando existan, basta con cambiar ese campo:
 * ningun componente construye la ruta por su cuenta.
 */
import { projects } from '@/content/projects'
import { image } from '@/lib/images'
import type { ProjectCategory, ProjectImage } from '@/types'

export type Category = {
  slug: string
  /** Identificador que comparten los proyectos. */
  id: ProjectCategory
  /** Nombre visible, con tildes. */
  label: string
  /** Frase corta de tres a seis palabras. */
  tagline: string
  description: string
  cover: ProjectImage
  /** Destino del enlace. Hoy, la pagina de «en construcción». */
  href: string
}

const EN_CONSTRUCCION = '/en-construccion'

const DEFINICIONES: readonly Omit<Category, 'cover' | 'href'>[] = [
  {
    slug: 'social-media',
    id: 'Social media',
    label: 'Social media',
    tagline: 'Formatos que la gente repite',
    description:
      'Series recurrentes, calendarios editoriales y piezas nativas de cada plataforma. Trabajo con formatos fijos porque son los que la audiencia aprende a reconocer y esperar.',
  },
  {
    slug: 'audiovisual',
    id: 'Audiovisual',
    label: 'Audiovisual',
    tagline: 'De la idea al máster',
    description:
      'Guion, dirección en set y supervisión de montaje. Equipos chicos y rodajes ordenados: prefiero dos jornadas bien planificadas a una semana improvisando.',
  },
  {
    slug: 'copywriting',
    id: 'Copywriting',
    label: 'Copywriting',
    tagline: 'La voz antes que el texto',
    description:
      'Voz de marca, guiones y textos que suenan a alguien y no a folleto. Empiezo escuchando cómo habla quien conoce el producto, y escribo desde ahí.',
  },
  {
    slug: 'campana',
    id: 'Campana',
    label: 'Campaña',
    tagline: 'Una idea, muchas piezas',
    description:
      'Concepto, bajada a piezas y coordinación del despliegue. La parte difícil no es la idea: es que sobreviva intacta a treinta adaptaciones.',
  },
  {
    slug: 'branding',
    id: 'Branding',
    label: 'Branding',
    tagline: 'Cómo se ve y cómo suena',
    description:
      'Territorio visual y verbal, sistemas de contenido y manuales que alguien puede usar sin llamarme. Acompaño el rebrand hasta que el equipo lo maneja solo.',
  },
]

export const categories: readonly Category[] = DEFINICIONES.map((definicion) => ({
  ...definicion,
  href: EN_CONSTRUCCION,
  cover: image(
    `/images/categorias/${definicion.slug}-cover.webp`,
    `Portada de la disciplina ${definicion.label}`,
    1400,
    1050,
  ),
}))

/** Cuantos trabajos hay publicados en una disciplina. */
export function countProjects(id: ProjectCategory): number {
  return projects.filter((project) => project.category === id).length
}
