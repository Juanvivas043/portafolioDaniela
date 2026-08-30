import Link from 'next/link'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

/**
 * `overflow-hidden` recorta la capa de barrido; el `outline` de foco es
 * exterior a la caja, asi que no se ve afectado.
 */
const BASE =
  'group relative inline-flex cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-[2px] eyebrow whitespace-nowrap transition-colors duration-500 ease-expo disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40'

const SIZE: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5',
  md: 'px-7 py-3.5',
  lg: 'px-9 py-4.5',
}

/**
 * Reposo oscuro, hover claro — pero todo por ROL, ningun color crudo.
 *
 * El boton vive sobre crema y tambien dentro del panel de contacto, que es
 * vinotinto. Con `bg-wine` fijo, ahi dentro quedaba vino sobre vino y el boton
 * desaparecia. Con `bg-accent` se invierte solo: oscuro sobre claro, claro
 * sobre oscuro, porque el tono redefine el rol por debajo.
 *
 * El texto del hover si es `wine` literal y no un rol. El relleno que entra
 * siempre es claro —rosa palo sobre crema, crema sobre vino— asi que el vino es
 * el unico color que contrasta con los dos.
 */
const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-surface hover:text-wine',
  outline: 'border border-accent bg-transparent text-accent hover:text-wine',
  ghost: 'px-0 text-fg-muted hover:text-accent',
}

function styles(variant: ButtonVariant, size: ButtonSize, className?: string) {
  // El orden importa: la variante va despues del tamano para que `ghost`
  // pueda anular el padding lateral a traves de `cn`.
  return cn(BASE, SIZE[size], VARIANT[variant], className)
}

/**
 * Capa de interaccion. Entra desde la izquierda y sale por la derecha: el
 * origen cambia sin transicion, de modo que el relleno nunca retrocede.
 */
function Sweep({ variant }: { variant: ButtonVariant }) {
  if (variant === 'ghost') {
    return (
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-expo group-hover:origin-left group-hover:scale-x-100"
      />
    )
  }

  // Un unico relleno para las dos variantes solidas: el boton siempre se
  // ACLARA al pasar por encima, arranque relleno u outline.
  return (
    <span
      aria-hidden
      className="absolute inset-0 origin-right scale-x-0 bg-hover transition-transform duration-500 ease-expo group-hover:origin-left group-hover:scale-x-100"
    />
  )
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={styles(variant, size, className)} {...rest}>
      <Sweep variant={variant} />
      <span className="relative z-10 inline-flex items-center gap-3">{children}</span>
    </button>
  )
}

export type ButtonLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href'
> & {
  href: string
  variant?: ButtonVariant
  size?: ButtonSize
  /** Abre en pestana nueva con `rel` seguro. */
  external?: boolean
  className?: string
  children: ReactNode
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  external = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const content = (
    <>
      <Sweep variant={variant} />
      <span className="relative z-10 inline-flex items-center gap-3">{children}</span>
    </>
  )
  const classes = styles(variant, size, className)

  // `mailto:` y `tel:` no son rutas: el router de Next no debe interceptarlas.
  const isProtocol = /^(mailto:|tel:)/.test(href)

  if (external || isProtocol) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    )
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  )
}
