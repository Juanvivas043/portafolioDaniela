import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { SplitText } from '@/components/motion/SplitText'
import { ButtonLink } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { categories } from '@/content/categories'
import { services } from '@/content/services'
import { site } from '@/content/site'
import { toIndexLabel } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'En construcción',
  description:
    'Esta sección del portafolio de Daniela Jiménez todavía se está montando.',
  // Mientras la pagina no tenga contenido propio no debe entrar en el indice:
  // posicionar un marcador de posicion perjudica al resto del sitio.
  robots: { index: false, follow: true },
}

export default function EnConstruccion() {
  return (
    <>
      <Header />

      <main id="contenido">
        <Section id="en-construccion" tone="light" className="min-h-dvh pt-40">
          <div className="grid gap-x-gutter gap-y-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal as="div" variant="fade" duration={0.7} className="flex items-center gap-4">
                <span
                  aria-hidden
                  className="animate-pulse-soft size-1.5 shrink-0 rotate-45 bg-decor"
                />
                <span className="eyebrow text-fg-faint">Trabajo en curso</span>
                <span aria-hidden className="h-px flex-1 bg-rule" />
              </Reveal>

              <h1 className="mt-8 text-h1">
                <SplitText
                  as="span"
                  text="Esta página todavía se está montando"
                  scriptWords={[4]}
                  amount={0}
                  delay={0.1}
                  className="block"
                />
              </h1>

              <Reveal as="p" variant="up" delay={0.35} className="mt-8 max-w-[52ch] text-lead text-fg-muted">
                Cada disciplina y cada servicio tendrán aquí su propia página,
                con los trabajos completos y el detalle de lo que incluye.
                Mientras tanto, el portafolio de la home ya recoge todo lo
                publicado.
              </Reveal>

              <Reveal
                as="div"
                variant="up"
                delay={0.5}
                className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4"
              >
                <ButtonLink href="/#portfolio" variant="primary" size="lg">
                  Volver al portafolio
                  <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
                </ButtonLink>
                <ButtonLink href="/contacto" variant="ghost">
                  Escríbeme
                </ButtonLink>
              </Reveal>
            </div>

            {/* Indice de lo que vendra. No son enlaces: apuntarian todos aqui
                mismo, y un enlace que devuelve a la pagina actual es ruido. */}
            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal as="div" variant="fade" delay={0.3}>
                <p className="eyebrow border-b hairline pb-3 text-fg-faint">
                  Próximamente
                </p>
              </Reveal>

              <Stagger as="ul" stagger={0.06} delay={0.4} className="mt-2">
                {categories.map((category, index) => (
                  <StaggerItem
                    key={category.slug}
                    as="li"
                    variant="up"
                    className="flex items-baseline gap-4 border-b hairline py-3"
                  >
                    <span aria-hidden className="eyebrow tabular-nums text-accent">
                      {toIndexLabel(index)}
                    </span>
                    <span className="text-body">{category.label}</span>
                    <span className="ml-auto eyebrow text-fg-faint">Disciplina</span>
                  </StaggerItem>
                ))}

                {services.map((service, index) => (
                  <StaggerItem
                    key={service.slug}
                    as="li"
                    variant="up"
                    className="flex items-baseline gap-4 border-b hairline py-3"
                  >
                    <span aria-hidden className="eyebrow tabular-nums text-accent">
                      {toIndexLabel(categories.length + index)}
                    </span>
                    <span className="text-body">{service.title}</span>
                    <span className="ml-auto eyebrow text-fg-faint">Servicio</span>
                  </StaggerItem>
                ))}
              </Stagger>

              <Reveal as="p" variant="fade" delay={0.7} className="mt-8 eyebrow text-fg-faint">
                {site.location} · {site.timezone}
              </Reveal>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </>
  )
}
