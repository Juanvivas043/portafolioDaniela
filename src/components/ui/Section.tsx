import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

/**
 * Tonos del sitio, de mas claro a mas oscuro.
 *
 * El sitio es predominantemente claro: `wine` esta reservado a acentos
 * puntuales (la banda marquee y el pie), no a secciones de contenido.
 */
export type SectionTone = 'light' | 'paper' | 'blush' | 'wine'

export type SectionProps = {
  id: string
  tone?: SectionTone
  className?: string
  children: ReactNode
  /** Si es `false`, el contenido no se envuelve en `.shell` (secciones a sangre). */
  contained?: boolean
  'aria-labelledby'?: string
}

/**
 * Contenedor de seccion.
 *
 * Solo marca `data-tone`: los colores concretos viven en `globals.css`, que
 * redefine ahi los roles (`--color-surface`, `--color-fg`, ...). Por eso los
 * hijos escriben `text-fg` o `border-rule` y nunca un color crudo; asi la
 * misma seccion funciona sobre crema o sobre ciruela sin condicionales.
 */
export function Section({
  id,
  tone = 'light',
  className,
  children,
  contained = true,
  'aria-labelledby': labelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      data-tone={tone}
      aria-labelledby={labelledBy}
      // `isolate` mantiene los halos y las capas de mezcla dentro de la seccion.
      className={cn(
        'relative isolate scroll-mt-24 bg-surface py-section text-fg',
        className,
      )}
    >
      {contained ? <div className="shell">{children}</div> : children}
    </section>
  )
}
