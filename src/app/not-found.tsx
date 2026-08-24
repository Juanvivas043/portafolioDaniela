import type { Metadata } from 'next'
import Link from 'next/link'

import { Reveal } from '@/components/motion/Reveal'
import { SplitText } from '@/components/motion/SplitText'
import { ButtonLink } from '@/components/ui/Button'
import { featuredProjects } from '@/content/projects'
import { site } from '@/content/site'
import { toIndexLabel } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Página no encontrada',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col justify-between overflow-x-clip bg-surface text-fg">
      <div className="shell flex items-center justify-between gap-6 py-6">
        <Link
          href="/"
          className="text-[1.375rem] leading-none whitespace-nowrap text-fg transition-opacity duration-500 ease-expo hover:opacity-70 sm:text-[1.5rem]"
        >
          {site.firstName} <span className="script-accent text-accent">{site.lastName}</span>
        </Link>
        <span className="eyebrow text-fg-faint">Error 404</span>
      </div>

      {/* Cifra a sangre detras del texto: el 404 es la decoracion, no el mensaje. */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-[0.06em] bottom-[8%] -z-10 block leading-[0.72] font-serif text-[clamp(11rem,42vw,30rem)] tracking-tight text-fg-faint select-none"
      >
        404
      </span>

      <div className="shell grid grow content-center gap-x-8 gap-y-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:col-start-2">
          <Reveal as="p" variant="fade" duration={0.7} className="eyebrow text-fg-faint">
            Esta página no existe
          </Reveal>

          <h1 className="mt-7 max-w-[14ch] text-hero">
            <SplitText
              as="span"
              text="Aquí no hay nada que contar"
              scriptWords={[4]}
              delay={0.1}
              className="block"
            />
          </h1>

          <Reveal
            as="p"
            variant="up"
            delay={0.28}
            className="mt-8 max-w-[46ch] text-lead text-fg-muted"
          >
            La dirección que buscabas se movió, cambió de nombre o nunca llegó a
            publicarse. Lo que sí está en pie es el resto del portafolio.
          </Reveal>

          <Reveal as="div" variant="up" delay={0.38} className="mt-12 flex flex-wrap gap-5">
            <ButtonLink href="/" variant="primary" size="lg">
              Volver al inicio
            </ButtonLink>
            <ButtonLink href="/#portfolio" variant="outline" size="lg">
              Ver el portfolio
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal
          as="div"
          variant="up"
          delay={0.45}
          className="lg:col-span-3 lg:col-start-10 lg:self-end"
        >
          <p className="eyebrow text-fg-faint">Piezas destacadas</p>
          <ul className="mt-5 flex flex-col">
            {featuredProjects.map((project, i) => (
              <li key={project.slug}>
                <Link
                  href={`/proyectos/${project.slug}`}
                  className="group hairline flex items-baseline gap-4 border-t py-4 text-fg-muted transition-colors duration-500 ease-expo hover:text-fg-muted"
                >
                  <span aria-hidden className="eyebrow tabular-nums text-fg-faint">
                    {toIndexLabel(i)}
                  </span>
                  <span className="text-body transition-transform duration-500 ease-expo group-hover:translate-x-1">
                    {project.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="hairline border-t">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
          <p className="eyebrow text-fg-faint">{site.role}</p>
          <a
            href={`mailto:${site.email}`}
            className="eyebrow text-fg-muted transition-colors duration-400 ease-expo hover:text-fg"
          >
            {site.email}
          </a>
        </div>
      </div>
    </main>
  )
}
