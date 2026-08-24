import Link from 'next/link'

import { cn, toIndexLabel } from '@/lib/utils'

export type NavLinkVariant = 'header' | 'sidebar'

export type NavLinkProps = {
  href: string
  label: string
  /** Numero editorial de la seccion. `-1` rinde `00` (el hero). */
  index?: number
  active?: boolean
  onClick?: () => void
  className?: string
  variant?: NavLinkVariant
}

/**
 * Subrayado de barrido. Entra desde la izquierda y sale por la derecha: al
 * cambiar el origen sin transicion, la regla nunca retrocede sobre si misma.
 */
function Sweep({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none absolute -bottom-1.5 left-0 h-px w-full bg-current transition-transform duration-500 ease-expo',
        active
          ? 'origin-left scale-x-100'
          : 'origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100',
      )}
    />
  )
}

export function NavLink({
  href,
  label,
  index,
  active = false,
  onClick,
  className,
  variant = 'header',
}: NavLinkProps) {
  const numeral = index === undefined ? null : toIndexLabel(index)

  if (variant === 'sidebar') {
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-current={active ? 'true' : undefined}
        className={cn(
          'group hairline flex items-baseline gap-5 border-t py-5 transition-colors duration-500 ease-expo sm:gap-7',
          active ? 'text-fg-muted' : 'text-fg-muted hover:text-fg-muted',
          className,
        )}
      >
        {numeral ? (
          <span
            aria-hidden
            className={cn(
              'eyebrow w-7 shrink-0 tabular-nums transition-colors duration-500',
              active ? 'text-accent' : 'text-fg-faint',
            )}
          >
            {numeral}
          </span>
        ) : null}

        <span className="relative inline-block text-h3 leading-none transition-transform duration-600 ease-expo group-hover:translate-x-1.5">
          {label}
          <Sweep active={active} />
        </span>

        <span
          aria-hidden
          className={cn(
            'ml-auto size-1.5 shrink-0 translate-y-[-0.35em] bg-decor transition-opacity duration-500',
            active ? 'opacity-100' : 'opacity-0',
          )}
        />
      </Link>
    )
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? 'true' : undefined}
      className={cn(
        // 'whitespace-nowrap': con tracking amplio, una etiqueta de dos palabras
        // parte en dos lineas y descuadra la linea base de toda la navegacion.
        'group eyebrow relative inline-flex items-center gap-2 py-1 whitespace-nowrap transition-colors duration-500 ease-expo',
        active ? 'text-fg-muted' : 'text-fg-muted hover:text-fg-muted',
        className,
      )}
    >
      {numeral ? (
        <span aria-hidden className="tabular-nums text-fg-faint">
          {numeral}
        </span>
      ) : null}
      {label}
      <Sweep active={active} />
    </Link>
  )
}
