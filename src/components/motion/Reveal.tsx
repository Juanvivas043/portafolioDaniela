'use client'

import { motion, type Variants } from 'motion/react'
import type { ElementType, ReactNode } from 'react'

import { REVEAL_MARGIN, type PassThroughProps } from '@/components/motion/types'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

/**
 * Vocabulario de entradas del sitio. Mantenerlo cerrado es lo que hace que
 * todas las secciones se sientan parte del mismo sistema: nadie inventa una
 * curva o una distancia nueva por su cuenta.
 */
export type RevealVariant =
  | 'up' // desplazamiento vertical clasico
  | 'down'
  | 'left'
  | 'right'
  | 'fade' // solo opacidad
  | 'mask' // el contenido se descubre tras una mascara, como una cortina
  | 'scale' // acercamiento sutil, para imagenes
  | 'blur' // entra desenfocado y enfoca

const VARIANTS: Record<RevealVariant, Variants> = {
  up: {
    hidden: { opacity: 0, y: 42 },
    visible: { opacity: 1, y: 0 },
  },
  down: {
    hidden: { opacity: 0, y: -42 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -48 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 48 },
    visible: { opacity: 1, x: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  mask: {
    hidden: { opacity: 1, y: '110%' },
    visible: { opacity: 1, y: '0%' },
  },
  scale: {
    hidden: { opacity: 0, scale: 1.12 },
    visible: { opacity: 1, scale: 1 },
  },
  blur: {
    hidden: { opacity: 0, y: 26, filter: 'blur(14px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
  },
}

/** Curva unica de entrada: rapida al principio, larga cola de frenado. */
const EASE = [0.16, 1, 0.3, 1] as const

export type RevealTag = Extract<
  ElementType,
  | 'div'
  | 'section'
  | 'article'
  | 'aside'
  | 'figure'
  | 'figcaption'
  | 'header'
  | 'footer'
  | 'span'
  | 'p'
  | 'li'
  | 'ul'
  | 'ol'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
>

export type RevealProps = PassThroughProps & {
  children: ReactNode
  /** Etiqueta HTML resultante. Por defecto `div`. */
  as?: RevealTag
  variant?: RevealVariant
  /** Retardo en segundos. Encadenar elementos hermanos con 0.06–0.12. */
  delay?: number
  duration?: number
  /** Fraccion del elemento que debe verse para disparar (0–1). */
  amount?: number
  /** Si `false`, la animacion se repite cada vez que entra en pantalla. */
  once?: boolean
  className?: string
}

/**
 * Revela su contenido cuando entra en el viewport.
 *
 * Con `prefers-reduced-motion` se renderiza el elemento plano, sin `motion` ni
 * observador, de modo que no queda ningun trabajo de animacion pendiente.
 *
 * La variante `mask` requiere que el padre recorte: usa `<MaskedLine>`.
 */
export function Reveal({
  children,
  as = 'div',
  variant = 'up',
  delay = 0,
  duration = 0.9,
  amount = 0.3,
  once = true,
  className,
  ...rest
}: RevealProps) {
  const reduced = usePrefersReducedMotion()
  const Tag = as

  if (reduced) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  const MotionTag = motion[as] as typeof motion.div

  return (
    <MotionTag
      className={className}
      variants={VARIANTS[variant]}
      initial="hidden"
      animate={amount === 0 ? "visible" : undefined}
      whileInView={amount === 0 ? undefined : "visible"}
      viewport={{ once, amount, margin: REVEAL_MARGIN }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

/**
 * Envoltorio para la variante `mask`: recorta el desbordamiento para que la
 * linea aparezca deslizandose desde abajo en lugar de flotar.
 */
export function MaskedLine({
  children,
  className,
  ...props
}: Omit<RevealProps, 'variant' | 'as'>) {
  return (
    <span className={cn('block overflow-hidden pb-[0.12em]', className)}>
      <Reveal as="span" variant="mask" className="block" {...props}>
        {children}
      </Reveal>
    </span>
  )
}

export type StaggerProps = PassThroughProps & {
  children: ReactNode
  as?: RevealTag
  className?: string
  /** Separacion en segundos entre la entrada de un hijo y la del siguiente. */
  stagger?: number
  delay?: number
  amount?: number
  once?: boolean
}

/**
 * Escalona la entrada de sus hijos directos.
 *
 * Los hijos deben ser `<StaggerItem>`: heredan el estado `visible` del padre y
 * no montan su propio observador, lo que evita N observadores por lista.
 */
export function Stagger({
  children,
  as = 'div',
  className,
  stagger = 0.08,
  delay = 0,
  amount = 0.2,
  once = true,
  ...rest
}: StaggerProps) {
  const reduced = usePrefersReducedMotion()
  const Tag = as

  if (reduced) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  const MotionTag = motion[as] as typeof motion.div

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: REVEAL_MARGIN }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

export type StaggerItemProps = PassThroughProps & {
  children: ReactNode
  as?: RevealTag
  variant?: RevealVariant
  duration?: number
  className?: string
}

/** Hijo de `<Stagger>`. No dispara por si mismo: espera al padre. */
export function StaggerItem({
  children,
  as = 'div',
  variant = 'up',
  duration = 0.8,
  className,
  ...rest
}: StaggerItemProps) {
  const reduced = usePrefersReducedMotion()
  const Tag = as

  if (reduced) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  const MotionTag = motion[as] as typeof motion.div

  return (
    <MotionTag
      className={className}
      variants={VARIANTS[variant]}
      transition={{ duration, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
