'use client'

import { RotateCcw } from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'

import { Reveal } from '@/components/motion/Reveal'
import { SplitText } from '@/components/motion/SplitText'
import { Button, ButtonLink } from '@/components/ui/Button'
import { site } from '@/content/site'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  // El `digest` es lo unico que permite cruzar este fallo con el log del
  // servidor: sin este registro el error del cliente se pierde.
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="relative isolate flex min-h-dvh flex-col justify-between overflow-x-clip bg-void text-paper">
      <div className="shell flex items-center justify-between gap-6 py-6">
        <Link
          href="/"
          className="text-[1.375rem] leading-none whitespace-nowrap text-paper transition-opacity duration-500 ease-expo hover:opacity-70 sm:text-[1.5rem]"
        >
          {site.firstName} <span className="script-accent text-rose">{site.lastName}</span>
        </Link>
        <span className="eyebrow text-mauve-soft">Error inesperado</span>
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute -left-[0.04em] bottom-[10%] -z-10 block leading-[0.72] font-serif text-[clamp(9rem,34vw,24rem)] tracking-tight text-blush/[0.06] select-none uppercase"
      >
        Ups
      </span>

      <div className="shell grid grow content-center gap-x-8 gap-y-10 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:col-start-3">
          <Reveal as="p" variant="fade" duration={0.7} className="eyebrow text-blush/70">
            Algo se rompió por aquí
          </Reveal>

          <h1 className="mt-7 max-w-[13ch] text-hero">
            <SplitText
              as="span"
              text="Esto no salió como estaba escrito"
              scriptWords={[5]}
              delay={0.1}
              className="block"
            />
          </h1>

          <Reveal
            as="p"
            variant="up"
            delay={0.26}
            className="mt-8 max-w-[46ch] text-lead text-paper/70"
          >
            La página no pudo cargarse. Puedes intentarlo otra vez; si vuelve a
            fallar, escríbeme y lo reviso.
          </Reveal>

          <Reveal as="div" variant="up" delay={0.36} className="mt-12 flex flex-wrap gap-5">
            {/* `Reveal` no admite eventos: el boton los recibe como hijo. */}
            <Button onClick={reset} variant="primary" size="lg">
              <RotateCcw aria-hidden className="size-4" strokeWidth={1.5} />
              Reintentar
            </Button>
            <ButtonLink href="/" variant="outline" size="lg">
              Volver al inicio
            </ButtonLink>
          </Reveal>

          {error.digest ? (
            <p className="eyebrow mt-10 text-mauve-soft">
              Referencia <span className="tabular-nums text-blush/70">{error.digest}</span>
            </p>
          ) : null}
        </div>
      </div>

      <div className="hairline border-t">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
          <p className="eyebrow text-mauve-soft">{site.role}</p>
          <a
            href={`mailto:${site.email}`}
            className="eyebrow text-blush transition-colors duration-400 ease-expo hover:text-paper"
          >
            {site.email}
          </a>
        </div>
      </div>
    </main>
  )
}
