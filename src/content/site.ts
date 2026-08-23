/**
 * Datos transversales del sitio.
 *
 * TODO(daniela): reemplazar por los datos reales antes de publicar.
 * Todo el contenido editable vive en `src/content/`; ningun componente tiene
 * texto de negocio incrustado.
 */
export const site = {
  name: 'Daniela Jiménez',
  /** Nombre partido para poder componer el titular del hero. */
  firstName: 'Daniela',
  lastName: 'Jiménez',
  role: 'Creadora de contenido',
  /** Bajada corta. Aparece en el hero y en la metadata. */
  tagline:
    'Creadora de contenido para marcas. Convierto estrategia de marketing en piezas que la gente quiere ver.',
  /** Frase larga para `description` de SEO. */
  description:
    'Portafolio de Daniela Jiménez, creadora de contenido en el área de marketing: estrategia editorial, producción audiovisual, social media y copywriting para marcas.',
  email: 'hola@danielajimenez.com',
  phone: '+58 412 000 0000',
  phoneHref: '+584120000000',
  location: 'Caracas, Venezuela',
  /** Disponibilidad mostrada en el hero y en contacto. */
  availability: 'Disponible para proyectos',
  timezone: 'GMT-4',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://danielajimenez.com',
} as const

/** Palabras que rotan en la banda marquee bajo el hero. */
export const marqueeWords = [
  'Estrategia de contenido',
  'Dirección creativa',
  'Social media',
  'Guion y copy',
  'Producción audiovisual',
  'Storytelling de marca',
] as const
