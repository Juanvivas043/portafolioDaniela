import type { AriaRole, CSSProperties } from 'react'

/** Revela al entrar en pantalla; un margen gigante rompe la interseccion
 * en viewports pequeños y puede mantener contenido visible en opacidad cero. */
export const REVEAL_MARGIN = '0px 0px -24px 0px'

/**
 * Atributos de DOM que los envoltorios de movimiento dejan pasar.
 *
 * Es deliberadamente corto. Reenviar `ComponentPropsWithoutRef<'div'>` hacia
 * una etiqueta variable no tipa: los manejadores de eventos de `div` no son
 * asignables a `li`, y `onDrag`/`onAnimationStart` chocan con las firmas del
 * gesto de arrastre de motion. Todo lo demas se resuelve con `className`.
 */
export type PassThroughProps = {
  id?: string
  style?: CSSProperties
  role?: AriaRole
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-hidden'?: boolean
}
