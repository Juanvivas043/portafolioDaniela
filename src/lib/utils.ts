import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * `tailwind-merge` no conoce las utilidades propias declaradas con `@utility`
 * en `globals.css`, ni la escala tipografica personalizada. Sin esto, pasar
 * `className="text-h2"` a un componente cuyo default es `text-h1` produciria
 * ambas clases y ganaria la que Tailwind emita mas tarde, no la del consumidor.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        { text: ['display', 'hero', 'h1', 'h2', 'h3', 'lead', 'body', 'label'] },
      ],
      'font-family': [{ font: ['serif', 'script'] }],
    },
  },
})

/** Une clases condicionales resolviendo conflictos de Tailwind. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Formatea un indice como `01`, `02`, ... para la numeracion editorial. */
export function toIndexLabel(index: number) {
  return String(index + 1).padStart(2, '0')
}

/** Restringe un numero a un rango. */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

/** Convierte un texto libre en un slug estable para anchors e ids. */
export function slugify(value: string) {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
