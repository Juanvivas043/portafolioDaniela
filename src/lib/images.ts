import { blurMap, versionMap } from '@/content/generated/blur'
import type { ProjectImage } from '@/types'

/**
 * Declara una imagen del sitio.
 *
 * Adjunta el `blurDataURL` correspondiente desde el manifiesto generado, de
 * modo que los archivos de contenido solo describan la imagen (ruta, alt,
 * dimensiones) y nunca carguen con datos binarios.
 *
 * Si la ruta todavia no esta en el manifiesto devuelve la imagen sin
 * placeholder: se degrada a un hueco solido en lugar de romper el render.
 * Ejecuta `npm run media` para regenerarlo.
 *
 * @param src Ruta publica, siempre desde la raiz: `/images/...`
 * @param alt Texto alternativo descriptivo (no «imagen de...»).
 */
export function image(
  src: string,
  alt: string,
  width: number,
  height: number,
): ProjectImage {
  const blurDataURL = blurMap[src]

  /* La huella del contenido viaja en la URL. Los archivos de `public/` tienen
     nombre fijo y contenido que si cambia, asi que sin esto el navegador —que
     los cachea un ano— seguiria mostrando la version anterior indefinidamente.
     Paso de verdad: tras repintar la paleta seguian viendose los marcadores
     morados. */
  const version = versionMap[src]
  const url = version ? `${src}?v=${version}` : src

  return blurDataURL
    ? { src: url, alt, width, height, blurDataURL }
    : { src: url, alt, width, height }
}

/**
 * URL de una imagen decorativa que no pasa por `image()`.
 *
 * Existe para las que se referencian sueltas (una textura de fondo, por
 * ejemplo): sin la huella se quedarian congeladas en la cache igual que se
 * quedaron los marcadores al repintar la paleta.
 */
export function imageUrl(src: string): string {
  const version = versionMap[src]
  return version ? `${src}?v=${version}` : src
}

/** Relaciones de aspecto usadas en el sitio, como clases de Tailwind. */
export const ASPECT = {
  portrait: 'aspect-[3/4]',
  tall: 'aspect-[4/5]',
  square: 'aspect-square',
  landscape: 'aspect-[4/3]',
  wide: 'aspect-[16/9]',
  cinema: 'aspect-[21/9]',
} as const

/**
 * Cadenas `sizes` para `next/image`.
 *
 * Sin esto Next asume `100vw` y descarga la variante de 1920px para una
 * miniatura de 400px. Cada entrada refleja el ancho real que ocupa la imagen
 * en cada breakpoint.
 */
export const SIZES = {
  /** Imagen a ancho completo del viewport. */
  full: '100vw',
  /** Media pagina en escritorio, completa en movil. */
  half: '(max-width: 768px) 100vw, 50vw',
  /** Tercio en escritorio, mitad en tablet, completa en movil. */
  third: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  /** Columna de retrato del bloque «Sobre mi». */
  portrait: '(max-width: 1024px) 85vw, 42vw',
  /** Miniatura pequena (avatares, logos). */
  thumb: '(max-width: 640px) 40vw, 200px',
} as const
