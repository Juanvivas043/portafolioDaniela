import Image from 'next/image'
import type { ReactNode } from 'react'

import { ParallaxFrame } from '@/components/motion/Parallax'
import { ASPECT, SIZES } from '@/lib/images'
import { clamp, cn } from '@/lib/utils'
import type { ProjectImage } from '@/types'

export type MediaFrameProps = {
  image: ProjectImage
  /** Clase de `ASPECT`. */
  aspect?: string
  /** Cadena `sizes` de `next/image`. Usa `SIZES`. */
  sizes?: string
  priority?: boolean
  className?: string
  imgClassName?: string
  /** Si se pasa, la imagen se desplaza dentro del marco a esa velocidad. */
  parallax?: number
  /** Calidad de recodificacion de Next. Solo 75 (defecto) o 90. */
  quality?: 75 | 90
  /** Opacidad 0-100 del lavado inferior, para leyendas legibles. */
  overlay?: number
  /**
   * Vira la imagen hacia la paleta, de 0 a 100. Util para unificar material de
   * origen dispar; sobre fotografia real conviene dejarlo a 0, porque lo que
   * hace es sustituir el color original y se nota como un velo.
   */
  tint?: number
  children?: ReactNode
}

/**
 * Marco de imagen del sitio.
 *
 * Todas las fotos comparten un viraje comun a ciruela: es lo que hace que un
 * portafolio con material de origen dispar se lea como una sola pieza.
 */
export function MediaFrame({
  image,
  aspect = ASPECT.portrait,
  sizes = SIZES.half,
  priority = false,
  quality,
  className,
  imgClassName,
  parallax,
  overlay = 0,
  tint = 0,
  children,
}: MediaFrameProps) {
  // Next exige que `placeholder="blur"` venga acompanado de `blurDataURL`:
  // pasarlo como `undefined` lanza en tiempo de render.
  const blurProps = image.blurDataURL
    ? ({ placeholder: 'blur', blurDataURL: image.blurDataURL } as const)
    : {}

  const picture = (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={cn('object-cover', imgClassName)}
      {...blurProps}
    />
  )

  const wash = clamp(overlay, 0, 100) / 100
  const tintOpacity = clamp(tint, 0, 100) / 100

  return (
    <figure
      className={cn(
        'relative isolate overflow-hidden bg-surface-alt',
        aspect,
        className,
      )}
    >
      {parallax === undefined ? (
        picture
      ) : (
        <ParallaxFrame speed={parallax} className="absolute inset-0">
          {picture}
        </ParallaxFrame>
      )}

      {tintOpacity > 0 ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-wine mix-blend-color"
          style={{ opacity: tintOpacity }}
        />
      ) : null}

      {wash > 0 ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent"
          style={{ opacity: wash }}
        />
      ) : null}

      {children ? <div className="absolute inset-0 z-10">{children}</div> : null}
    </figure>
  )
}
