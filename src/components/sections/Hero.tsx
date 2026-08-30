import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { Parallax, ParallaxFrame, ParallaxGlow } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import { SplitText } from '@/components/motion/SplitText'
import { ButtonLink } from '@/components/ui/Button'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { Section } from '@/components/ui/Section'
import { about } from '@/content/about'
import { site } from '@/content/site'
import { ASPECT, imageUrl, SIZES } from '@/lib/images'

// Se resuelve en build (Server Component + SSG): evita tener que tocar el
// codigo cada enero para que el ano del margen siga siendo el correcto.
const currentYear = new Date().getFullYear()

/** Capas de fondo. Van detras de todo y fuera del arbol de accesibilidad. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <ParallaxFrame speed={0.14} className="absolute inset-0">
        <Image
          src={imageUrl('/images/textura-hero.webp')}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.04] mix-blend-multiply"
        />
      </ParallaxFrame>

      {/* Dos halos a profundidades distintas: el lejano se queda muy atras y
          el cercano casi acompana al scroll. Esa diferencia es lo que da
          sensacion de espacio sobre un fondo negro plano. */}
      <ParallaxGlow
        speed={0.36}
        size={44}
        opacity={0.045}
        color="var(--color-fg-faint)"
        className="left-[-18%] top-[-10%]"
      />
      <ParallaxGlow
        speed={0.16}
        size={26}
        opacity={0.035}
        color="var(--color-wine)"
        className="right-[-8%] top-[38%]"
      />

      <span className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-surface" />
    </div>
  )
}

export function Hero() {
  return (
    <Section
      id="inicio"
      tone="light"
      contained={false}
      className="min-h-dvh overflow-clip py-0"
    >
      <Backdrop />

      {/* Etiqueta del margen izquierdo: solo en pantallas anchas, donde hay
          canal de sobra fuera de la caja de texto. */}
      <span
        aria-hidden
        className="eyebrow pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 rotate-180 text-accent [writing-mode:vertical-rl] xl:block"
      >
        Portafolio {currentYear} — {site.location}
      </span>

      <div className="shell relative flex min-h-dvh flex-col justify-between gap-y-12 pt-28 pb-10 md:pt-32 lg:pt-36">
        <Reveal
          as="header"
          variant="fade"
          duration={1.1}
          amount={0}
          className="flex items-start justify-between gap-6 border-t hairline pt-4"
        >
          <p className="eyebrow text-fg-faint">{site.role}</p>
          <p className="eyebrow shrink-0 text-fg-faint">
            <span className="hidden sm:inline">Caracas · </span>
            {currentYear}
          </p>
        </Reveal>

        <div className="relative grid grid-cols-1 items-end gap-y-10 lg:grid-cols-12 lg:gap-x-6">
          <div className="relative z-20 lg:col-span-9 lg:col-start-1 lg:row-start-1">
            <h1 className="text-display text-fg">
              <SplitText
                as="span"
                text={site.firstName}
                className="block"
                amount={0}
                delay={0.15}
                duration={1.1}
                stagger={0.06}
              />
              {/* El apellido rompe la alineacion y cambia de voz: es la firma
                  del titular, no una segunda linea del mismo bloque. */}
              <SplitText
                as="span"
                text={site.lastName}
                className="block pl-[12%] text-accent sm:pl-[18%] lg:pl-[26%]"
                scriptWords={[0]}
                amount={0}
                delay={0.45}
                duration={1.1}
              />
            </h1>
          </div>

          <div className="relative z-20 flex flex-col gap-8 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:pl-[12%]">
            <Reveal variant="blur" delay={0.7} duration={1} amount={0}>
              <p className="max-w-[44ch] text-lead text-fg-faint">{site.tagline}</p>
            </Reveal>

            <Reveal
              variant="up"
              delay={0.85}
              duration={0.9}
              amount={0}
              className="flex flex-wrap items-center gap-x-10 gap-y-5"
            >
              <ButtonLink href="#contacto" variant="primary" size="lg">
                Hablemos de tu marca
                <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
              </ButtonLink>
              <ButtonLink href="#portfolio" variant="ghost">
                Ver trabajos
              </ButtonLink>
            </Reveal>
          </div>

          {/* En movil el retrato pasa a ser textura de fondo: mantiene la
              composicion sin competir con el titular ni empujar el pliegue. */}
          <div className="absolute right-0 top-0 z-0 w-[64%] max-w-[18rem] opacity-25 sm:max-w-[22rem] lg:static lg:z-10 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:ml-[-12%] lg:w-auto lg:max-w-none lg:self-center lg:opacity-100">
            <div className="relative">
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-5 -left-5 hidden size-full border hairline lg:block"
              />
              <MediaFrame
                image={about.heroPortrait}
                aspect={ASPECT.tall}
                sizes={SIZES.portrait}
                priority
                quality={90}
                // Parallax contenido: `ParallaxFrame` agranda la imagen un
                // (1 + 2*speed) para poder desplazarla sin descubrir el fondo,
                // asi que cada punto de velocidad se come encuadre. En el
                // retrato del hero prima que ella se vea entera.
                parallax={0.07}
              >
                {/* Lavado por la izquierda: es el borde por el que el apellido
                    se solapa con la foto en escritorio. */}
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-r from-surface from-0% via-surface/25 via-12% to-transparent to-30%"
                />
              </MediaFrame>
            </div>
          </div>
        </div>

        <Reveal
          variant="fade"
          delay={1}
          duration={1}
          amount={0}
          className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6 border-t hairline pt-4"
        >
          <p className="eyebrow flex items-center gap-3 text-fg-faint">
            <span
              aria-hidden
              className="animate-pulse-soft size-1.5 shrink-0 rotate-45 bg-decor"
            />
            {site.availability}
          </p>

          <a
            href="#sobre-mi"
            className="group order-last flex items-center gap-3 text-fg-faint transition-colors duration-500 ease-expo hover:text-fg-muted sm:order-none"
          >
            <span className="eyebrow">Desplaza</span>
            <span
              aria-hidden
              className="relative h-10 w-px overflow-hidden bg-rule"
            >
              <span className="animate-pulse-soft absolute inset-x-0 top-0 h-4 bg-decor" />
            </span>
            <ArrowDown
              className="animate-pulse-soft size-4 transition-transform duration-500 ease-expo group-hover:translate-y-1"
              strokeWidth={1.25}
              aria-hidden
            />
          </a>

          <p className="eyebrow text-fg-faint">
            {site.location} · {site.timezone}
          </p>
        </Reveal>
      </div>

      {/* Barrido lento del borde inferior: cose el hero con la banda marquee. */}
      <Parallax
        speed={0.1}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px"
      >
        <span className="block h-px w-full bg-gradient-to-r from-transparent via-rule to-transparent" />
      </Parallax>
    </Section>
  )
}
