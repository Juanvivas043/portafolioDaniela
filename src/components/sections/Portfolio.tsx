import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import { ParallaxGlow } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'
import { categoryLabel, projectCategories, projects } from '@/content/projects'
import { ASPECT } from '@/lib/images'
import { cn, toIndexLabel } from '@/lib/utils'

/** Clases estaticas: Tailwind no puede leer un nombre de clase construido. */
const SPAN_LG: Record<number, string> = {
  5: 'lg:col-span-5',
  7: 'lg:col-span-7',
}

const START_LG: Record<number, string> = {
  0: 'lg:col-start-1',
  5: 'lg:col-start-6',
  7: 'lg:col-start-8',
}

/** Velocidades distintas por posicion: la rejilla respira al scrollear. */
const DRIFT = [0.14, 0.25, 0.19, 0.1, 0.27, 0.16]

type Piece = {
  project: (typeof projects)[number]
  index: string
  position: number
  className: string
  parallax: number
}

/**
 * Coloca las piezas a mano sobre doce columnas: las destacadas ocupan siete
 * columnas y el resto cinco, empaquetadas fila a fila.
 *
 * Se resuelve una sola vez al cargar el modulo porque la galeria es completa y
 * fija: no hay nada que recalcular en el navegador.
 */
const PIECES: Piece[] = (() => {
  let cursor = 0
  let row = 0

  return projects.map((project, position) => {
    const width = project.featured ? 7 : 5

    if (cursor + width > 12) {
      cursor = 0
      row += 1
    }

    const start = cursor
    const lead = start === 0
    const currentRow = row

    cursor += width
    if (cursor >= 12) {
      cursor = 0
      row += 1
    }

    // Zigzag vertical: en una fila baja la pieza de la derecha y en la
    // siguiente la de la izquierda. En movil y tablet el desfase se anula.
    const nudge =
      currentRow % 2 === 0
        ? lead
          ? ''
          : 'lg:mt-[8vw]'
        : lead
          ? 'lg:mt-[11vw]'
          : ''

    return {
      project,
      index: toIndexLabel(position),
      position,
      parallax: DRIFT[position % DRIFT.length] ?? 0.18,
      className: cn(
        project.featured ? 'md:col-span-6' : 'md:col-span-3',
        SPAN_LG[width] ?? '',
        START_LG[start] ?? '',
        nudge,
      ),
    }
  })
})()

function Card({ piece }: { piece: Piece }) {
  const { project, index, position, parallax } = piece
  const featured = project.featured
  const category = categoryLabel[project.category]

  return (
    <Reveal
      as="div"
      variant="up"
      delay={Math.min(position, 3) * 0.08}
      duration={1}
      amount={0.15}
      className="h-full"
    >
      <Link href={`/proyectos/${project.slug}`} className="group block h-full">
        {/* El contexto se anade como texto oculto DENTRO del enlace, no como
            `aria-label`. Un `aria-label` sustituye al contenido en lugar de
            ampliarlo, y dejaba fuera del nombre accesible el titulo y el
            tagline que si se ven en pantalla (WCAG 2.5.3, «Label in Name»). */}
        <span className="sr-only">
          Ver el proyecto {project.title} para {project.client}, {category}{' '}
          {project.year}.
        </span>

        <MediaFrame
          image={project.cover}
          aspect={featured ? ASPECT.tall : ASPECT.landscape}
          className={featured ? 'md:aspect-[4/3] lg:aspect-[4/5]' : undefined}
          sizes={
            featured
              ? '(max-width: 1024px) 100vw, 58vw'
              : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw'
          }
          parallax={parallax}
          overlay={40}
          imgClassName="transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.06]"
        >
          <Tag className="absolute bottom-4 left-4 border-blush/40 bg-void/45 text-blush">
            {category}
          </Tag>
        </MediaFrame>

        <div className="mt-6 flex flex-col gap-3">
          <div className="flex items-center gap-4">
            <span className="eyebrow tabular-nums text-rose">{index}</span>
            <span
              aria-hidden
              className="h-px flex-1 bg-mauve/45 transition-colors duration-500 ease-expo group-hover:bg-blush/70"
            />
            <span className="eyebrow text-blush/75">
              {project.client} ·{' '}
              <span className="tabular-nums">{project.year}</span>
            </span>
          </div>

          <h3
            className={cn(
              'text-h3 transition-transform duration-700 ease-expo group-hover:translate-x-2',
              featured && 'lg:text-h2',
            )}
          >
            {project.title}
          </h3>

          <p className="max-w-[42ch] text-body text-paper/65">{project.tagline}</p>

          {/* En tactil no hay hover: la senal solo se esconde de lg en adelante. */}
          <span className="mt-1 inline-flex translate-x-0 items-center gap-2 eyebrow text-blush opacity-100 transition-all duration-500 ease-expo lg:-translate-x-2 lg:opacity-0 lg:group-focus-visible:translate-x-0 lg:group-focus-visible:opacity-100 lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
            Ver proyecto
            <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.5} />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}

export function Portfolio() {
  return (
    <Section id="portfolio" tone="void" aria-labelledby="portfolio-titulo">
      <ParallaxGlow
        className="-left-[18%] top-[38%] hidden lg:block"
        speed={0.34}
        color="var(--color-plum)"
        size={44}
      />

      <span
        aria-hidden
        className="pointer-events-none absolute left-3 top-1/3 hidden rotate-180 eyebrow text-mauve-soft/50 [writing-mode:vertical-rl] xl:block"
      >
        Portfolio — 03
      </span>

      <div className="grid gap-x-gutter gap-y-12 lg:grid-cols-12 lg:items-end">
        <SectionHeading
          index="03"
          eyebrow="Portfolio"
          title="Trabajo que ya está afuera"
          scriptWords={[4]}
          description="Seis encargos donde se puede señalar la decisión creativa: qué se propuso, qué se produjo y qué pasó después. Están todos aquí, del guion al máster entregado."
          titleId="portfolio-titulo"
          className="lg:col-span-7"
        />

        {/* Indice de disciplinas. No filtra: es el sumario de lo que abarca la
            galeria, y cada pieza repite la suya sobre su portada. */}
        <Reveal as="div" variant="fade" delay={0.2} className="lg:col-span-5 lg:pb-2">
          <div className="flex items-baseline justify-between gap-4 border-b hairline pb-3">
            <span className="eyebrow text-blush/60">Disciplinas</span>
            <span className="eyebrow tabular-nums text-blush/60">
              {String(PIECES.length).padStart(2, '0')} piezas
            </span>
          </div>

          <ul className="mt-5 flex flex-wrap gap-2 lg:justify-end">
            {projectCategories.map((category) => (
              <Tag key={category} as="li">
                {categoryLabel[category]}
              </Tag>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mt-[clamp(3.5rem,8vw,6rem)] grid grid-cols-1 gap-x-gutter gap-y-[clamp(3.5rem,7vw,6rem)] md:grid-cols-6 lg:grid-cols-12 lg:items-start">
        {PIECES.map((piece) => (
          <article key={piece.project.slug} className={piece.className}>
            <Card piece={piece} />
          </article>
        ))}
      </div>

      <Reveal
        as="div"
        variant="up"
        delay={0.1}
        className="mt-[clamp(4.5rem,11vw,9rem)] grid gap-8 border-t hairline pt-10 lg:grid-cols-12 lg:items-end"
      >
        <p className="text-h3 lg:col-span-6">
          El siguiente proyecto puede ser el{' '}
          <span className="script-accent text-rose">tuyo</span>.
        </p>
        <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
          <ButtonLink href="#contacto" variant="outline">
            Escríbeme
          </ButtonLink>
        </div>
      </Reveal>
    </Section>
  )
}
