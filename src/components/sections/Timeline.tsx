'use client'

import { motion } from 'motion/react'

import { Parallax } from '@/components/motion/Parallax'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { REVEAL_MARGIN } from '@/components/motion/types'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { experience } from '@/content/experience'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

/** Misma curva que los envoltorios de `motion`: el sistema no se rompe. */
const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Regla que se traza de izquierda a derecha al entrar en pantalla.
 *
 * Es la unica razon por la que este archivo es cliente: `Reveal` solo desplaza
 * o funde, y aqui hace falta un `scaleX` con origen a la izquierda para que
 * cada fila parezca dibujarse sola.
 */
function DrawnRule({
  accent = false,
  delay = 0,
}: {
  accent?: boolean
  delay?: number
}) {
  const reduced = usePrefersReducedMotion()
  const tone = accent ? 'bg-rose/70' : 'bg-mauve/40'

  if (reduced) {
    return <span aria-hidden className={cn('block h-px w-full', tone)} />
  }

  return (
    <motion.span
      aria-hidden
      className={cn('gpu block h-px w-full origin-left', tone)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 'some', margin: REVEAL_MARGIN }}
      transition={{ duration: 1.05, delay, ease: EASE }}
    />
  )
}

export function Timeline() {
  // El orden lo decide `startYear`, no la posicion en el archivo de contenido.
  const rows = [...experience].sort((a, b) => b.startYear - a.startYear)
  const primerAno = rows.length
    ? Math.min(...rows.map((item) => item.startYear))
    : 2019

  return (
    <Section
      id="trayectoria"
      tone="carbon"
      contained={false}
      aria-labelledby="trayectoria-titulo"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* `writing-mode` en vez de `rotate`: la caja de layout ya nace
            estrecha, asi la etiqueta del margen no ensancha la pagina. */}
        <span
          aria-hidden
          // Marginalia decorativa: repite el rotulo de la seccion. Fuera del arbol
          // de accesibilidad no se anuncia dos veces y queda exenta del minimo
          // de contraste, que es lo que permite dejarla en un susurro.
          className="eyebrow absolute top-1/2 left-[1.4vw] hidden -translate-y-1/2 rotate-180 text-paper/20 [writing-mode:vertical-rl] xl:block"
        >
          Trayectoria · {primerAno} — Actualidad
        </span>
      </div>

      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow="Dónde he trabajado"
          title="El camino hasta aquí"
          scriptWords={[3]}
          titleId="trayectoria-titulo"
          description="Cuatro puestos, de pasante a creadora senior. Cada uno dejó una parte del oficio que sigo usando a diario."
        />

        <Reveal
          as="div"
          variant="fade"
          delay={0.12}
          duration={0.7}
          className="mt-20 hidden grid-cols-12 gap-x-10 pb-5 lg:grid"
        >
          <span className="eyebrow col-span-2 text-paper/60">Periodo</span>
          <span className="eyebrow col-span-5 text-paper/60">Empresa y rol</span>
          <span className="eyebrow col-span-4 col-start-9 text-paper/60">
            Lo que dejé
          </span>
        </Reveal>

        <ol className="mt-12 lg:mt-0">
          {rows.map((item) => {
            const actual = item.current === true

            return (
              <li
                key={`${item.company}-${item.startYear}`}
                // `isolate` deja el ano gigante detras del texto de la fila sin
                // que se cuele bajo el fondo de la seccion.
                className="relative isolate"
              >
                <DrawnRule accent={actual} />

                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[52%] items-center overflow-hidden md:flex"
                >
                  <Parallax speed={0.22} className="w-full">
                    <span
                      className="block text-right leading-none tracking-[-0.045em] whitespace-nowrap text-rose/[0.07]"
                      style={{ fontSize: 'clamp(6rem, 15vw, 14rem)' }}
                    >
                      {item.startYear}
                    </span>
                  </Parallax>
                </div>

                <div
                  className={cn(
                    'grid gap-x-10 gap-y-7 lg:grid-cols-12',
                    actual ? 'py-12 lg:py-20' : 'py-10 lg:py-14',
                  )}
                >
                  <Reveal
                    as="div"
                    variant="up"
                    duration={0.75}
                    delay={0.06}
                    className="flex items-center gap-3 lg:col-span-2 lg:flex-col lg:items-start lg:gap-5"
                  >
                    {actual ? (
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        <span
                          aria-hidden
                          className="absolute inset-0 animate-pulse-soft rounded-full bg-rose"
                        />
                        <span
                          aria-hidden
                          className="absolute inset-[3px] rounded-full bg-rose"
                        />
                        <span className="sr-only">Puesto actual</span>
                      </span>
                    ) : null}
                    <time
                      dateTime={String(item.startYear)}
                      className={cn(
                        'eyebrow tabular-nums',
                        actual ? 'text-rose' : 'text-blush/70',
                      )}
                    >
                      {item.period}
                    </time>
                  </Reveal>

                  <div className="lg:col-span-5">
                    <Reveal
                      as="h3"
                      variant="up"
                      duration={0.85}
                      delay={0.1}
                      className={cn(
                        actual ? 'text-h2 text-paper' : 'text-h3 text-paper/90',
                      )}
                    >
                      {item.company}
                    </Reveal>

                    <Reveal
                      as="p"
                      variant="up"
                      duration={0.8}
                      delay={0.18}
                      className={cn(
                        'mt-3 text-lead',
                        actual ? 'text-blush' : 'text-paper/75',
                      )}
                    >
                      {item.role}
                    </Reveal>

                    <Reveal
                      as="p"
                      variant="up"
                      duration={0.8}
                      delay={0.24}
                      className="mt-6 max-w-[54ch] text-base leading-relaxed text-paper/60"
                    >
                      {item.description}
                    </Reveal>
                  </div>

                  <div className="lg:col-span-4 lg:col-start-9">
                    <Reveal
                      as="p"
                      variant="fade"
                      duration={0.7}
                      delay={0.14}
                      className="eyebrow text-paper/60"
                    >
                      {item.location}
                    </Reveal>

                    <Stagger
                      as="ul"
                      stagger={0.07}
                      delay={0.08}
                      amount={0.15}
                      className="mt-6 flex flex-col gap-4"
                    >
                      {item.highlights.map((highlight) => (
                        <StaggerItem
                          as="li"
                          key={highlight}
                          variant="up"
                          duration={0.7}
                          className="flex gap-4 text-base leading-relaxed text-paper/70"
                        >
                          <span
                            aria-hidden
                            className={cn(
                              'mt-[0.85em] h-px w-5 shrink-0',
                              actual ? 'bg-rose/70' : 'bg-mauve/60',
                            )}
                          />
                          <span>{highlight}</span>
                        </StaggerItem>
                      ))}
                    </Stagger>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>

        <DrawnRule />

        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pt-6">
          <span className="eyebrow text-paper/60">
            {rows.length} puestos · Caracas, Venezuela
          </span>
          <span className="eyebrow tabular-nums text-paper/60">
            {primerAno} — Actualidad
          </span>
        </div>
      </div>
    </Section>
  )
}
