'use client'

import { ArrowUpRight, Plus } from 'lucide-react'
import { motion, useSpring } from 'motion/react'
import { useState, type PointerEvent as ReactPointerEvent } from 'react'

import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { services } from '@/content/services'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn, toIndexLabel } from '@/lib/utils'
import type { Service } from '@/types'

const EASE = [0.16, 1, 0.3, 1] as const

/** Blando y con poca masa: el halo persigue al cursor sin llegar a alcanzarlo. */
const SPRING = { stiffness: 190, damping: 26, mass: 0.5 } as const

const TITLE_ID = 'servicios-titulo'

export function Services() {
  // Acordeon de apertura unica: dos fichas abiertas a la vez rompen el ritmo de
  // sumario, que es lo que sostiene la lectura de la lista.
  const [openSlug, setOpenSlug] = useState<string | null>(null)

  return (
    <Section id="servicios" tone="light" aria-labelledby={TITLE_ID}>
      {/* Etiqueta de margen: solo cabe cuando la ventana supera el ancho del
          shell mas sus canales, de ahi el breakpoint a medida. */}
      <span
        aria-hidden
        className="eyebrow pointer-events-none absolute top-1/2 left-8 hidden -translate-y-1/2 rotate-180 text-fg-faint [writing-mode:vertical-rl] min-[1750px]:block"
      >
        Servicios — 02
      </span>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <SectionHeading
          className="lg:col-span-7"
          index="02"
          eyebrow="Servicios"
          title="Tu fórmula visual con intención"
          scriptWords={[4]}
          titleId={TITLE_ID}
        />

        <Reveal
          as="div"
          variant="up"
          delay={0.22}
          className="lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-3"
        >
          <span aria-hidden className="block h-px w-16 bg-wine/40" />
          <p className="mt-6 text-body text-wine/85">
            Comenzamos con nuestro programa insignia. Diseñado para transformar tu imagen
            en tu mejor carta de presentación y construir una presencia auténtica que abra puertas.
          </p>
        </Reveal>
      </div>

      <Stagger
        as="ul"
        stagger={0.07}
        amount={0.1}
        className="mt-20 border-b hairline lg:mt-28"
      >
        {services.map((service, index) => (
          <StaggerItem
            as="li"
            key={service.slug}
            variant="up"
            duration={0.7}
            className="border-t hairline"
          >
            <ServiceRow
              service={service}
              index={index}
              isOpen={openSlug === service.slug || services.length === 1}
              onToggle={() =>
                setOpenSlug((current) =>
                  current === service.slug ? null : service.slug,
                )
              }
            />
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal
        as="div"
        variant="up"
        delay={0.1}
        className="mt-16 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
      >
        <p className="max-w-[36ch] text-lead text-wine">
          ¿Lista para dejar el piloto automático y construir tu presencia auténtica? Hablemos de tus objetivos de imagen.
        </p>
        <ButtonLink
          href="/servicios/your-signature-formula"
          variant="primary"
          size="md"
          className="self-start sm:self-auto"
        >
          Ver programa completo
          <ArrowUpRight aria-hidden className="size-4 ml-1" />
        </ButtonLink>
      </Reveal>
    </Section>
  )
}

type ServiceRowProps = {
  service: Service
  index: number
  isOpen: boolean
  onToggle: () => void
}

function ServiceRow({ service, index, isOpen, onToggle }: ServiceRowProps) {
  const reduced = usePrefersReducedMotion()
  const glowX = useSpring(0, SPRING)
  const glowY = useSpring(0, SPRING)

  const buttonId = `servicio-${service.slug}`
  const panelId = `servicio-${service.slug}-panel`
  const Icon = service.icon

  function trackPointer(
    event: ReactPointerEvent<HTMLButtonElement>,
    immediate: boolean,
  ) {
    // Solo raton: en tactil no hay posicion de reposo y el halo aparece justo
    // debajo del dedo que ya esta tapando la fila.
    if (reduced || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    if (immediate) {
      // Sin el salto al entrar, el halo viajaria desde la esquina superior
      // izquierda cruzando la fila entera a la vista del usuario.
      glowX.jump(x)
      glowY.jump(y)
      return
    }
    glowX.set(x)
    glowY.set(y)
  }

  const panel = (
    <div
      id={panelId}
      role="region"
      aria-labelledby={buttonId}
      inert={!isOpen}
      className="grid gap-10 pb-14 lg:grid-cols-12 lg:gap-x-8"
    >
      <p className="text-lead text-fg-muted lg:col-span-5 lg:col-start-2">
        {service.description}
      </p>

      <div className="lg:col-span-4 lg:col-start-8">
        <p className="eyebrow text-fg-faint">Entregables</p>
        <ul className="mt-5">
          {service.deliverables.map((deliverable, i) => (
            <li
              key={deliverable}
              className="flex gap-5 border-t hairline py-4 text-body text-fg"
            >
              <span className="eyebrow shrink-0 pt-[0.55em] text-fg-faint">
                {toIndexLabel(i)}
              </span>
              <span>{deliverable}</span>
            </li>
          ))}
        </ul>

        <ButtonLink
          href={service.href}
          variant="ghost"
          className="mt-7"
          // Sin el nombre del servicio, un lector de pantalla oiria cinco
          // enlaces identicos llamados «Ver servicio».
          aria-label={`Ver el servicio de ${service.title}`}
          tabIndex={isOpen ? undefined : -1}
        >
          Ver servicio
          <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.5} />
        </ButtonLink>
      </div>
    </div>
  )

  return (
    <>
      <button
        type="button"
        id={buttonId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        onPointerEnter={(event) => trackPointer(event, true)}
        onPointerMove={(event) => trackPointer(event, false)}
        className="group relative isolate flex w-full cursor-pointer items-start gap-5 overflow-hidden py-8 text-left sm:gap-8 lg:items-center lg:py-11"
      >
        <span
          aria-hidden
          className={cn(
            'absolute inset-0 -z-10 transition-colors duration-500 ease-expo',
            isOpen ? 'bg-hover/25' : 'bg-transparent group-hover:bg-hover/20',
          )}
        />

        {reduced ? null : (
          <motion.span
            aria-hidden
            style={{ x: glowX, y: glowY }}
            className="pointer-events-none absolute top-0 left-0 -z-10 hidden lg:block"
          >
            <span
              className="block h-56 w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-multiply blur-2xl transition-opacity duration-500 ease-expo group-hover:opacity-60"
              style={{
                backgroundImage:
                  'radial-gradient(circle, var(--color-hover) 0%, var(--color-hover) 48%, transparent 72%)',
              }}
            />
          </motion.span>
        )}

        <span
          className={cn(
            'eyebrow shrink-0 pt-[0.9em] tabular-nums transition-colors duration-500 ease-expo lg:pt-0',
            isOpen ? 'text-wine' : 'text-fg-faint group-hover:text-wine',
          )}
        >
          {toIndexLabel(index)}
        </span>

        <span className="min-w-0 flex-1 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
          <span className="flex items-center gap-4 sm:gap-6 lg:col-span-7">
            <span
              className={cn(
                'grid h-9 w-9 shrink-0 place-items-center border transition duration-500 ease-expo',
                isOpen
                  ? 'border-transparent bg-accent text-surface'
                  : 'hairline text-wine opacity-45 group-hover:border-rule group-hover:opacity-100',
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.25} aria-hidden />
            </span>
            <span
              className={cn(
                'block text-h3 text-fg transition-transform duration-500 ease-expo md:text-h2',
                isOpen ? 'translate-x-1.5' : 'group-hover:translate-x-1.5',
              )}
            >
              {service.title}
            </span>
          </span>

          <span className="mt-4 block max-w-[42ch] text-body text-fg-faint lg:col-span-5 lg:mt-0 lg:max-w-none lg:justify-self-end lg:text-right">
            {service.summary}
          </span>
        </span>

        <span
          aria-hidden
          className={cn(
            'mt-[0.6em] grid shrink-0 place-items-center text-wine transition-transform duration-500 ease-expo lg:mt-0',
            isOpen ? 'rotate-45' : 'group-hover:rotate-90',
          )}
        >
          <Plus className="h-5 w-5" strokeWidth={1} />
        </span>
      </button>

      {reduced ? (
        <div className={cn('overflow-hidden', isOpen ? 'h-auto' : 'h-0')}>
          {panel}
        </div>
      ) : (
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
          transition={{
            height: { duration: 0.6, ease: EASE },
            opacity: { duration: isOpen ? 0.5 : 0.25, delay: isOpen ? 0.1 : 0 },
          }}
          className="overflow-hidden"
        >
          {panel}
        </motion.div>
      )}
    </>
  )
}
