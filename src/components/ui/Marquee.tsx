'use client'

import { Fragment, type ReactNode } from 'react'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

/** Rombo de marca: sustituye a cualquier bullet o emoji como separador. */
const DEFAULT_SEPARATOR = (
  <span
    aria-hidden
    className="mx-6 inline-block size-1.5 shrink-0 rotate-45 bg-decor/70 md:mx-10"
  />
)

export type MarqueeProps = {
  items: readonly string[]
  reverse?: boolean
  className?: string
  separator?: ReactNode
  pauseOnHover?: boolean
}

function Track({
  items,
  separator,
  hidden,
}: {
  items: readonly string[]
  separator: ReactNode
  hidden?: boolean
}) {
  return (
    <ul
      className="flex shrink-0 items-center"
      {...(hidden ? { 'aria-hidden': true } : {})}
    >
      {items.map((item, i) => (
        <Fragment key={`${item}-${i}`}>
          <li className="whitespace-nowrap">{item}</li>
          <li aria-hidden className="flex items-center">
            {separator}
          </li>
        </Fragment>
      ))}
    </ul>
  )
}

/**
 * Cinta infinita. La pista contiene la lista dos veces y recorre -50%, de modo
 * que el reinicio del ciclo cae exactamente sobre el primer elemento y no se
 * percibe corte. La copia va oculta al lector de pantalla.
 */
export function Marquee({
  items,
  reverse = false,
  className,
  separator = DEFAULT_SEPARATOR,
  pauseOnHover = false,
}: MarqueeProps) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return (
      <div className={cn('w-full', className)}>
        <ul className="flex flex-wrap items-center">
          {items.map((item, i) => (
            <Fragment key={`${item}-${i}`}>
              <li className="whitespace-nowrap">{item}</li>
              <li aria-hidden className="flex items-center">
                {separator}
              </li>
            </Fragment>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className={cn('fade-x relative w-full overflow-hidden', className)}>
      <div
        className={cn(
          'flex w-max',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
          pauseOnHover && 'hover:[animation-play-state:paused]',
        )}
      >
        <Track items={items} separator={separator} />
        <Track items={items} separator={separator} hidden />
      </div>
    </div>
  )
}
