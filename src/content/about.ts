/**
 * Bloque «Sobre mi»: biografia oficial de Daniela Jiménez (@dajidress).
 * Datos actualizados de su presentación oficial de marca.
 */
import { image } from '@/lib/images'
import type { ProcessStep, ProjectImage, Stat } from '@/types'

export const about: {
  greeting: string
  roles: string
  paragraphs: readonly string[]
  stats: readonly Stat[]
  process: readonly ProcessStep[]
  heroPortrait: ProjectImage
  portrait: ProjectImage
  portraitAlt: ProjectImage
  signature: string
} = {
  greeting: '¡Hola! Me llamo Daniela, pero dime Daji',
  roles: 'Fashion Stylist | Corporate Girl | Dirección Creativa',
  paragraphs: [
    'Visto con intención y te enseño a transformar tu imagen en tu mejor carta de presentación. Tu ropa no es algo superficial: es la herramienta más potente para comunicar quién eres y destacar con un sello personal único.',
    'Como Asesora de Imagen, Estilista y Personal Shopper certificada (Academia Barhoum), aplico la psicología de la moda en 360°: desde estilismo para comerciales, vallas publicitarias y desfiles de pasarela, hasta la estrategia de contenido para marcas y la asesoría de imagen personal.',
    'Vestir con propósito fue el motor para escalar mi propia marca: construir una comunidad de +90k seguidores y +3M de impresiones no fue suerte, sino el resultado de una fórmula visual intencional.',
    'Hoy combino el estilismo, la dirección creativa y la estrategia digital para que dejes el piloto automático, te vuelvas totalmente reconocible y construyas una presencia auténtica que abra puertas.',
  ],
  stats: [
    { value: '90', suffix: 'k+', label: 'Seguidores en comunidad digital' },
    { value: '3', suffix: 'M+', label: 'Impresiones y alcance orgánico' },
    { value: '360', suffix: '°', label: 'Estilismo en comerciales, pasarela y marcas' },
    { value: '100', suffix: '%', label: 'Asesora certificada (Academia Barhoum)' },
  ],
  process: [
    {
      title: 'Diagnóstico',
      description:
        'Analizamos tu punto de partida, tu rutina diaria y el mensaje exacto que deseas proyectar para alinear tu estilo a tus metas reales.',
    },
    {
      title: 'Color & Silueta',
      description:
        'Identificamos tu paleta cromática favorecedora y las proporciones arquitectónicas de prendas que potencian tu figura natural.',
    },
    {
      title: 'Curaduría',
      description:
        'Hacemos detox de clóset eliminando piezas sin propósito y construyendo un armario cápsula eficiente donde todo combina entre sí.',
    },
    {
      title: 'Fórmula Signature',
      description:
        'Diseñamos tu fórmula visual única con combinaciones preparadas para que te vistas con confianza sin dudar ni perder tiempo.',
    },
  ],
  heroPortrait: image(
    '/images/portrait-hero.webp',
    'Daniela Jiménez de cuerpo entero en estudio, mirando a cámara',
    600,
    750,
  ),
  portrait: image(
    '/images/daniela-sobre-mi.webp',
    'Daniela Jiménez sentada en una silla de estudio, con blazer negro y gafas',
    1600,
    2132,
  ),
  portraitAlt: image(
    '/images/portrait-secundario.webp',
    'Daniela Jiménez revisando un encuadre en el monitor durante un rodaje',
    800,
    1000,
  ),
  signature: 'Visto con intención y propósito',
}
