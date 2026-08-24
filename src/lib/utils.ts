import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * `tailwind-merge` solo sabe deshacer un conflicto entre dos clases si conoce
 * las DOS. Nuestras escalas propias (`--spacing-section`, `--color-fg`,
 * `--text-h1`...) le son ajenas, asi que sin declararlas aqui trata
 * `py-section` como una clase desconocida, no la ve chocar con el `py-0` que
 * pasa el consumidor, y emite las dos: gana la que Tailwind imprima mas tarde.
 *
 * Eso no da error en ninguna parte, solo estilos que no obedecen. Paso ya una
 * vez: el hero pedia `py-0` y acababa sumando el `py-section` de `Section`,
 * con 214px de aire muerto sobre el titular en movil.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: ['gutter', 'section'],
      ease: ['expo', 'quart', 'back'],
      animate: ['marquee', 'marquee-reverse', 'drift', 'pulse-soft'],
      color: [
        // Roles semanticos (ver los bloques `[data-tone]` de globals.css)
        'surface',
        'surface-alt',
        'fg',
        'fg-muted',
        'fg-faint',
        'accent',
        'decor',
        'rule',
        // Paleta cruda
        'ink',
        'paper',
        'plum',
        'plum-deep',
        'mauve',
        'mauve-soft',
        'rose',
        'blush',
        'void',
        'carbon',
        'cream',
      ],
    },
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
