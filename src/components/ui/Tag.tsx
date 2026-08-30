import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { cn } from '@/lib/utils'

/**
 * El estado inactivo hereda el color del contenedor (`text-current`) para que
 * la misma pildora funcione sobre seccion oscura y sobre seccion clara sin que
 * el consumidor tenga que corregir el contraste.
 */
const BASE =
  'inline-flex items-center rounded-[2px] border px-3.5 py-2 eyebrow whitespace-nowrap transition-colors duration-400 ease-expo'

const IDLE = 'hairline text-current'
const ACTIVE = 'border-rule bg-accent text-surface'

export type TagProps = {
  children: ReactNode
  active?: boolean
  className?: string
  as?: 'span' | 'li'
}

export function Tag({ children, active = false, className, as = 'span' }: TagProps) {
  const Element = as
  return (
    <Element className={cn(BASE, active ? ACTIVE : IDLE, className)}>
      {children}
    </Element>
  )
}

export type TagButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'type'
> & {
  children: ReactNode
  active?: boolean
  onClick: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
  className?: string
  type?: 'button'
}

export function TagButton({
  children,
  active = false,
  onClick,
  className,
  type = 'button',
  ...rest
}: TagButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        BASE,
        'cursor-pointer',
        active ? ACTIVE : cn(IDLE, 'hover:border-rule'),
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
