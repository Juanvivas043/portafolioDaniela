import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export type SectionTone = 'void' | 'carbon' | 'plum' | 'light'

/**
 * Cada tono fija fondo Y color de texto por defecto. Asi una seccion clara no
 * tiene que repetir `text-ink` en cada hijo, y el contraste queda decidido en
 * un unico sitio.
 */
const TONE: Record<SectionTone, string> = {
  void: 'bg-void text-paper',
  carbon: 'bg-carbon text-paper',
  plum: 'bg-plum-deep text-blush',
  light: 'bg-cream text-ink',
}

export type SectionProps = {
  id: string
  tone?: SectionTone
  className?: string
  children: ReactNode
  /** Si es `false`, el contenido no se envuelve en `.shell` (secciones a sangre). */
  contained?: boolean
  'aria-labelledby'?: string
}

export function Section({
  id,
  tone = 'void',
  className,
  children,
  contained = true,
  'aria-labelledby': labelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      // `isolate` mantiene los halos y las capas de mezcla dentro de la seccion.
      className={cn(
        'relative isolate scroll-mt-24 py-section',
        TONE[tone],
        className,
      )}
    >
      {contained ? <div className="shell">{children}</div> : children}
    </section>
  )
}
