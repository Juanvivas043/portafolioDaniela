/**
 * Inventario de piezas del portafolio.
 *
 * TODO(daniela): los seis proyectos son marcadores de posición con clientes
 * ficticios. Criticos al sustituir: `client` (debe ser un cliente real y con
 * permiso para publicarse), `results` (las metricas tienen que ser verificables
 * o borrarse: el campo es opcional) y los `alt` de cada imagen. `slug` alimenta
 * la ruta /portfolio/[slug], asi que cambiarlo rompe enlaces ya compartidos.
 * Cuando existan piezas publicadas, agregar `externalUrl`.
 */
import { image } from '@/lib/images'
import type { Project, ProjectCategory } from '@/types'

export const projectCategories: readonly ProjectCategory[] = [
  'Social media',
  'Audiovisual',
  'Copywriting',
  'Campana',
  'Branding',
] as const

/**
 * Texto visible de cada categoria.
 *
 * El identificador va sin tildes para poder usarlo en slugs y comparaciones;
 * lo que se pinta en pantalla vive aqui. Vive en el contenido y no en un
 * componente porque lo consumen la galeria y las paginas de detalle, y pintar
 * el identificador en crudo escribia «Campana» sin la ñ.
 */
export const categoryLabel: Record<ProjectCategory, string> = {
  'Social media': 'Social media',
  Audiovisual: 'Audiovisual',
  Copywriting: 'Copywriting',
  Campana: 'Campaña',
  Branding: 'Branding',
}

export const projects: readonly Project[] = [
  {
    slug: 'lanzamiento-lumina',
    title: 'Lanzamiento Lúmina',
    client: 'Lumina Skincare',
    category: 'Campana',
    year: '2025',
    tagline: 'Una rutina que empieza de noche',
    description:
      'Lumina lanzaba su primer sérum nocturno en un mercado donde todas las marcas prometían lo mismo con la misma luz blanca. Propuse mover la campaña a la hora real de uso: grabamos todo entre las diez de la noche y la una de la mañana, con luz práctica de casa. La campaña se armó como una serie de cinco piezas encadenadas, cada una con un gancho distinto pero el mismo cierre. Escribí los guiones, dirigí las dos jornadas de rodaje y supervisé los cortes para pauta.',
    role: ['Dirección creativa', 'Guion', 'Dirección en set', 'Supervisión de post'],
    results: [
      { label: 'Alcance orgánico del lanzamiento', value: '184 mil' },
      { label: 'Retención media a 3 segundos', value: '62%' },
      { label: 'Costo por vista frente al trimestre previo', value: '-28%' },
    ],
    cover: image(
      '/images/proyectos/lanzamiento-lumina-cover.webp',
      'Frasco del sérum Lúmina sobre una repisa de baño iluminada por una lámpara cálida',
      1400,
      1050,
    ),
    gallery: [
      image(
        '/images/proyectos/lanzamiento-lumina-01.webp',
        'Modelo aplicando el sérum frente a un espejo con luz nocturna de habitación',
        1200,
        1500,
      ),
      image(
        '/images/proyectos/lanzamiento-lumina-02.webp',
        'Fotograma de la campaña con el producto y el texto de cierre sobre fondo oscuro',
        1600,
        900,
      ),
    ],
    featured: true,
  },
  {
    slug: 'serie-ritual-diario',
    title: 'Serie Ritual diario',
    client: 'Lumina Skincare',
    category: 'Social media',
    year: '2025',
    tagline: 'Formato fijo, audiencia que vuelve',
    description:
      'Después del lanzamiento, la cuenta de Lumina publicaba mucho y retenía poco: cada pieza empezaba de cero. Armé un formato recurrente de sesenta segundos que sale los martes y jueves, siempre con la misma estructura de tres tiempos. La repetición le dio a la audiencia algo que reconocer y al equipo interno una plantilla para producir sin depender de mí. Escribo los guiones del mes y el equipo de la marca graba con la guía técnica.',
    role: ['Estrategia editorial', 'Guion', 'Producción de la serie'],
    results: [
      { label: 'Piezas publicadas en seis meses', value: '48' },
      { label: 'Guardados por pieza frente al promedio anterior', value: '3,1x' },
      { label: 'Seguidores nuevos en el semestre', value: '11 mil' },
    ],
    cover: image(
      '/images/proyectos/serie-ritual-diario-cover.webp',
      'Mesa de trabajo con los productos de la serie ordenados para grabar',
      1400,
      1050,
    ),
    gallery: [
      image(
        '/images/proyectos/serie-ritual-diario-01.webp',
        'Composición vertical de tres capturas de la serie con el mismo encuadre',
        1200,
        1500,
      ),
      image(
        '/images/proyectos/serie-ritual-diario-02.webp',
        'Plantilla de la serie con la retícula de texto en pantalla',
        1600,
        900,
      ),
    ],
    featured: false,
  },
  {
    slug: 'voz-de-marca-nordo',
    title: 'Voz de marca Nordo',
    client: 'Nordo Café',
    category: 'Copywriting',
    year: '2024',
    tagline: 'Un café que deja de explicarse',
    description:
      'Nordo escribía como un manual de catación: notas, altitudes, porcentajes. Nada de eso le decía nada a quien entraba a comprar medio kilo por primera vez. Entrevisté a los tostadores y a tres baristas de barra, y descubrí que en voz alta explicaban el café con comparaciones domésticas y sin ninguna solemnidad. Convertí eso en un manual de voz corto y reescribí las fichas de los doce cafés, la web y la secuencia de bienvenida.',
    role: ['Investigación de voz', 'Copywriting', 'Manual de tono'],
    results: [
      { label: 'Fichas de producto reescritas', value: '12' },
      { label: 'Apertura de la secuencia de bienvenida', value: '41%' },
      { label: 'Consultas por catálogo al mes', value: '+24%' },
    ],
    cover: image(
      '/images/proyectos/voz-de-marca-nordo-cover.webp',
      'Bolsas de café Nordo con las nuevas etiquetas sobre una mesa de madera',
      1400,
      1050,
    ),
    gallery: [
      image(
        '/images/proyectos/voz-de-marca-nordo-01.webp',
        'Detalle de una etiqueta con el texto de producto reescrito',
        1200,
        1500,
      ),
      image(
        '/images/proyectos/voz-de-marca-nordo-02.webp',
        'Páginas del manual de voz abiertas mostrando ejemplos de sí y no',
        1600,
        900,
      ),
    ],
    featured: false,
  },
  {
    slug: 'documental-oficios',
    title: 'Documental Oficios',
    client: 'Fundación Raíz',
    category: 'Audiovisual',
    year: '2024',
    tagline: 'Cuatro talleres, cuatro manos',
    description:
      'La Fundación Raíz quería registrar oficios que están desapareciendo antes de que se pierdan del todo. Propuse no hacer un video institucional sino cuatro retratos de doce minutos, uno por taller, cada uno sostenido por el sonido del trabajo más que por la entrevista. Rodamos en Caracas y en Barlovento durante tres semanas con un equipo de cuatro personas. Dirigí las cuatro piezas, hice las entrevistas y acompañé el montaje hasta el máster.',
    role: ['Dirección', 'Entrevistas', 'Guion de montaje', 'Producción de campo'],
    results: [
      { label: 'Piezas documentales entregadas', value: '4' },
      { label: 'Proyecciones en centros culturales', value: '9' },
      { label: 'Minutos de archivo cedidos a la fundación', value: '320' },
    ],
    cover: image(
      '/images/proyectos/documental-oficios-cover.webp',
      'Artesano trabajando en su taller con luz de ventana entrando de lado',
      1400,
      1050,
    ),
    gallery: [
      image(
        '/images/proyectos/documental-oficios-01.webp',
        'Retrato vertical de una de las protagonistas del documental en su taller',
        1200,
        1500,
      ),
      image(
        '/images/proyectos/documental-oficios-02.webp',
        'Plano general del rodaje con el equipo de cámara y sonido en el taller',
        1600,
        900,
      ),
    ],
    featured: true,
  },
  {
    slug: 'rebrand-casa-flor',
    title: 'Rebrand Casa Flor',
    client: 'Casa Flor',
    category: 'Branding',
    year: '2023',
    tagline: 'De floristería a casa abierta',
    description:
      'Casa Flor pasó de vender arreglos a la calle a alquilar su patio para talleres y eventos, pero su comunicación seguía anclada al mostrador. Trabajé con el estudio de diseño en la parte narrativa: qué es el lugar ahora, cómo lo nombra y qué promete. Escribí el relato de marca, los nombres de los espacios y toda la señalética. Después produje el banco de fotos y video que sostuvo el primer año de la nueva etapa.',
    role: ['Dirección creativa', 'Relato de marca', 'Producción de contenido'],
    results: [
      { label: 'Piezas de banco producidas', value: '140' },
      { label: 'Reservas de taller en el primer trimestre', value: '+37%' },
      { label: 'Espacios nombrados y señalizados', value: '6' },
    ],
    cover: image(
      '/images/proyectos/rebrand-casa-flor-cover.webp',
      'Patio de Casa Flor montado para un taller, con plantas y mesas largas',
      1400,
      1050,
    ),
    gallery: [
      image(
        '/images/proyectos/rebrand-casa-flor-01.webp',
        'Señalética del nuevo sistema colgada en la entrada del patio',
        1200,
        1500,
      ),
      image(
        '/images/proyectos/rebrand-casa-flor-02.webp',
        'Aplicaciones de marca sobre papel, empaque y tarjetas de Casa Flor',
        1600,
        900,
      ),
    ],
    featured: true,
  },
  {
    slug: 'formato-vertical-arena',
    title: 'Formato vertical Arena',
    client: 'Arena Estudio',
    category: 'Social media',
    year: '2022',
    tagline: 'Proceso en lugar de resultado',
    description:
      'Arena Estudio publicaba únicamente obra terminada y su cuenta parecía un catálogo silencioso. Convencí al equipo de abrir el taller: las piezas ahora muestran el error, el pegamento, la mano que corrige. Diseñé el formato vertical, la retícula de texto en pantalla y un ritmo de publicación que el estudio pudiera sostener solo. Fue el primer proyecto en el que dejé instalado un sistema en vez de un paquete de piezas.',
    role: ['Estrategia de formato', 'Producción', 'Capacitación del equipo interno'],
    results: [
      { label: 'Piezas verticales producidas', value: '60' },
      { label: 'Duración media de visualización', value: '19 s' },
      { label: 'Encargos entrados por mensaje directo', value: '+18%' },
    ],
    cover: image(
      '/images/proyectos/formato-vertical-arena-cover.webp',
      'Taller de Arena Estudio con herramientas y piezas de cerámica a medio terminar',
      1400,
      1050,
    ),
    gallery: [
      image(
        '/images/proyectos/formato-vertical-arena-01.webp',
        'Encuadre vertical de unas manos corrigiendo una pieza en el torno',
        1200,
        1500,
      ),
      image(
        '/images/proyectos/formato-vertical-arena-02.webp',
        'Serie de fotogramas del formato vertical dispuestos en fila',
        1600,
        900,
      ),
    ],
    featured: false,
  },
] as const

export const featuredProjects: readonly Project[] = projects.filter((p) => p.featured)

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
