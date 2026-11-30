'use client'

import { motion } from 'motion/react'
import { Fragment, type ElementType } from 'react'

import { REVEAL_MARGIN } from '@/components/motion/types'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

const EASE = [0.16, 1, 0.3, 1] as const

type SplitTag = Extract<ElementType, 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'>

/**
 * La caja que recorta la palabra tambien cortaria los descendentes (`g`, `y`,
 * y sobre todo las colas de la script). El par padding/margen negativo le da
 * aire por abajo sin alterar el ritmo vertical del titular.
 */
const CLIP_BOX = 'inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em]'

/**
 * Titular que entra palabra a palabra desde debajo de una mascara.
 *
 * Recibe `text` como cadena y no como `children` a proposito: necesita
 * trocear el contenido, y aceptar nodos arbitrarios haria imposible mantener
 * la accesibilidad. El texto completo se expone en `aria-label` y los trozos
 * quedan ocultos al lector de pantalla.
 *
 * Para mezclar la serif con la script dentro del mismo titular, marca las
 * palabras de acento con `scriptWords` (indices base 0).
 */
export function SplitText({
  text,
  as = 'span',
  className,
  wordClassName,
  delay = 0,
  stagger = 0.055,
  duration = 0.95,
  amount = 0.4,
  once = true,
  scriptWords,
}: {
  text: string
  as?: SplitTag
  className?: string
  wordClassName?: string
  delay?: number
  stagger?: number
  duration?: number
  amount?: number
  once?: boolean
  /** Indices de palabra que se renderizan con la tipografia script. */
  scriptWords?: readonly number[]
}) {
  const reduced = usePrefersReducedMotion()
  const Tag = as
  const words = text.split(' ')
  const scriptSet = new Set(scriptWords ?? [])

  if (reduced) {
    return (
      <Tag className={className}>
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <span
              className={cn(
                'inline-block',
                scriptSet.has(i) && 'script-accent',
                wordClassName,
              )}
            >
              {word}
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </Tag>
    )
  }

  const MotionTag = motion[as] as typeof motion.span

  return (
    <MotionTag
      className={className}
      initial="hidden"
      animate={amount === 0 ? "visible" : undefined}
      whileInView={amount === 0 ? undefined : "visible"}
      viewport={{ once, amount, margin: REVEAL_MARGIN }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {/* El texto accesible va en un nodo real oculto en lugar de en un
          `aria-label`: ese atributo esta prohibido sobre un `span` sin rol, y
          `as` puede ser precisamente un `span`. Asi el nombre accesible es
          correcto sea cual sea la etiqueta. */}
      <span className="sr-only">{text}</span>

      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span aria-hidden className={CLIP_BOX}>
            <motion.span
              className={cn(
                'inline-block',
                scriptSet.has(i) && 'script-accent',
                wordClassName,
              )}
              variants={{
                hidden: { y: '115%', opacity: 0 },
                visible: { y: '0%', opacity: 1 },
              }}
              transition={{ duration, ease: EASE }}
            >
              {word}
            </motion.span>
          </span>
          {/* Espacio real entre cajas: si viviese dentro del recorte, el
              navegador lo colapsaria y las palabras se pegarian. */}
          {i < words.length - 1 ? <span aria-hidden> </span> : null}
        </Fragment>
      ))}
    </MotionTag>
  )
}
