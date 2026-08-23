import type { AriaRole, CSSProperties } from 'react'

/**
 * Margen del observador que dispara las entradas.
 *
 * Extiende el borde SUPERIOR del area de observacion muy por encima del
 * viewport, de modo que cualquier elemento que ya haya quedado arriba cuente
 * como visto. El borde inferior no se toca: lo que esta por debajo sigue
 * esperando a que el usuario baje.
 *
 * Sin esto, al recargar a media pagina (el navegador restaura la posicion de
 * scroll) nada de lo que queda por encima llega a intersecar nunca, y como las
 * entradas son `once` se quedan en `opacity: 0` de forma permanente: al subir,
 * media pagina aparece en blanco.
 */
export const REVEAL_MARGIN = '100000px 0px 0px 0px'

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
