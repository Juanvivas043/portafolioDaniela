'use client'

import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'

import type { PassThroughProps } from '@/components/motion/types'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

/**
 * Capa que se desplaza a distinta velocidad que el scroll.
 *
 * `speed` es la fraccion de la altura del viewport que recorre la capa
 * mientras cruza la pantalla:
 *   - positivo  -> la capa se queda atras (fondo lejano)
 *   - negativo  -> la capa adelanta al scroll (primer plano)
 *   - 0.15–0.35 -> rango util; por encima de 0.5 se nota artificial
 *
 * Anima `y` con `transform`, nunca `top`/`margin`, para que el navegador lo
 * resuelva en el compositor sin recalcular layout.
 */
export function Parallax({
  children,
  speed = 0.2,
  className,
  /** Suaviza el seguimiento del scroll. Desactivalo en capas de texto. */
  smooth = true,
  ...rest
}: {
  children: ReactNode
  speed?: number
  className?: string
  smooth?: boolean
} & PassThroughProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    // De «el borde superior del elemento toca el borde inferior del viewport»
    // a «el borde inferior del elemento toca el borde superior del viewport».
    offset: ['start end', 'end start'],
  })

  const smoothed = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  })

  const progress = smooth ? smoothed : scrollYProgress
  const distance = speed * 100
  const y = useTransform(progress, [0, 1], [`${distance}%`, `${-distance}%`])

  if (reduced) {
    return (
      <div ref={ref} className={className} {...rest}>
        {children}
      </div>
    )
  }

  return (
    <div ref={ref} className={className} {...rest}>
      <motion.div style={{ y }} className="gpu h-full w-full">
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Parallax para imagenes de fondo: el contenedor recorta y el hijo, mas alto
 * que el marco, se desplaza dentro. Evita que aparezcan bandas vacias.
 *
 * El hijo debe rellenar el area (`<Image fill>` o `absolute inset-0`).
 */
export function ParallaxFrame({
  children,
  speed = 0.18,
  className,
  ...rest
}: {
  children: ReactNode
  speed?: number
  className?: string
} & PassThroughProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // El hijo mide (1 + 2*speed) veces el marco, asi que puede recorrer
  // +/- speed sin descubrir el fondo.
  const overscan = speed * 100
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${-overscan}%`, `${overscan}%`],
  )

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)} {...rest}>
      {reduced ? (
        <div className="absolute inset-0">{children}</div>
      ) : (
        <motion.div
          style={{ y, height: `${100 + overscan * 2}%`, top: `${-overscan}%` }}
          className="gpu absolute inset-x-0"
        >
          {children}
        </motion.div>
      )}
    </div>
  )
}

/**
 * Halo difuso que deriva con el scroll. Es el recurso que da profundidad al
 * fondo negro sin caer en el «blob de gradiente» generico: va desenfocado,
 * fuera de foco y en movimiento lento.
 */
export function ParallaxGlow({
  className,
  speed = 0.3,
  color = 'var(--color-wine-soft)',
  size = 40,
  opacity = 0.05,
}: {
  className?: string
  speed?: number
  /** Color CSS del halo. Usa tokens de la paleta. */
  color?: string
  /** Diametro en `rem`. */
  size?: number
  /**
   * Sobre fondo claro un halo saturado se lee como una mancha, no como
   * profundidad: aqui hay que quedarse muy por debajo de lo que pedia el
   * fondo negro original.
   */
  opacity?: number
}) {
  return (
    <Parallax
      speed={speed}
      aria-hidden
      className={cn('pointer-events-none absolute -z-10', className)}
    >
      <div
        className="animate-drift rounded-full blur-[110px]"
        style={{
          width: `${size}rem`,
          height: `${size}rem`,
          backgroundColor: color,
          opacity,
        }}
      />
    </Parallax>
  )
}
