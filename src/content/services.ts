import { image } from '@/lib/images'
import { videoclipsGallery } from '@/content/videoclips-gallery'
import { imageAdvisoryGallery } from '@/content/image-advisory-gallery'
import type { Service } from '@/types'

/** Las portadas y galerias se completaran al asignar el material real. */
export const services: readonly Service[] = [
  {
    slug: 'your-signature-formula', title: 'Your Signature Formula', featured: true,
    summary: 'Tu firma visual, construida con intención.',
    description: 'Un programa de styling de cuatro semanas para explorar tu estilo y construir una imagen personal auténtica.',
    cover: image('/images/portrait-hero.webp', 'Daniela Jiménez, creadora de Your Signature Formula', 1600, 2000),
    href: '/servicios/your-signature-formula', gallery: [],
  },
  {
    slug: 'asesorias-de-imagen', title: 'Asesorías de Imagen',
    summary: 'Una imagen que habla de ti.',
    description: 'Un espacio para explorar tu estilo, reconocer lo que quieres comunicar y encontrar una manera de vestir que acompañe tu identidad y tu día a día.',
    cover: image('/images/servicios/asesorias-de-imagen/portada-comparativa-vertical.webp', 'Comparativa del cambio de imagen de una clienta', 303, 450),
    href: '/works/asesorias-de-imagen', gallery: imageAdvisoryGallery,
  },
  {
    slug: 'creacion-de-contenido', title: 'Creación de contenido',
    summary: 'Ideas que toman forma y conectan.',
    description: 'Contenido visual que conecta la identidad de una marca con su audiencia, a través de una mirada creativa y una narrativa coherente.',
    cover: image('/images/creacion-de-contenido/ovejita.webp', 'Creación de contenido para marcas', 976, 1350),
    href: '/works/creacion-de-contenido', gallery: [],
  },
  {
    slug: 'styling-videoclips', title: 'Styling Videoclips',
    summary: 'El vestuario también cuenta la historia.',
    description: 'Estilismo que acompaña el universo de cada propuesta musical. Prendas, siluetas y detalles pensados en diálogo con el artista y la dirección visual.',
    cover: image('/images/servicios/styling-videoclips/rodaje-22.webp', 'Estilismo en el rodaje de un videoclip', 864, 648),
    href: '/works/styling-videoclips', gallery: videoclipsGallery,
  },
  {
    slug: 'styling-para-marcas', title: 'Styling para marcas',
    summary: 'La esencia de tu marca, en cada look.',
    description: 'Una propuesta de estilismo alineada con la identidad de cada marca, para dar coherencia a sus imágenes y acompañar el concepto de sus producciones.',
    cover: image('/images/servicios/styling-para-marcas/pawer-madres/campana-25.webp', 'Estilismo para la campaña de PAWER', 582, 864),
    href: '/works/styling-para-marcas', gallery: [],
  },
  {
    slug: 'styling-desfiles-de-moda', title: 'Styling Desfiles de moda',
    summary: 'Una colección, una mirada en conjunto.',
    description: 'Estilismo para presentar una colección en pasarela, cuidando la relación entre prendas, accesorios y siluetas dentro de la propuesta del desfile.',
    cover: image('/images/servicios/desfiles-de-moda/desfile-44.webp', 'Vestuario y estilismo de pasarela', 577, 864),
    href: '/works/styling-desfiles-de-moda', gallery: [],
  },
]

export const featuredServices = services.filter(service => service.featured)
export const workCategories = services.filter(service => !service.featured)
