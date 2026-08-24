import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import { Reveal } from '@/components/motion/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { categories, countProjects, type Category } from '@/content/categories'
import { projects } from '@/content/projects'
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
const DRIFT = [0.14, 0.24, 0.18, 0.1, 0.22]

type Piece = {
  category: Category
  index: string
  position: number
  count: number
  className: string
  parallax: number
  /** Las anchas mandan mas: titular mayor y portada apaisada. */
  wide: boolean
}

/**
 * Coloca las cinco disciplinas sobre doce columnas, alternando ancho.
 *
 * La ultima queda a la izquierda con cinco columnas vacias a su derecha: ese
 * hueco es deliberado, es lo que evita que la rejilla se lea como una tabla.
 */
const PIECES: Piece[] = (() => {
  const WIDTHS = [7, 5, 5, 7, 7]
  let cursor = 0
  let row = 0

  return categories.map((category, position) => {
    const width = WIDTHS[position] ?? 5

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
      category,
      index: toIndexLabel(position),
      position,
      count: countProjects(category.id),
      wide: width === 7,
      parallax: DRIFT[position % DRIFT.length] ?? 0.18,
      className: cn(
        width === 7 ? 'md:col-span-6' : 'md:col-span-3',
        SPAN_LG[width] ?? '',
        START_LG[start] ?? '',
        nudge,
      ),
    }
  })
})()

function Card({ piece }: { piece: Piece }) {
  const { category, index, position, parallax, count, wide } = piece

  return (
    <Reveal
      as="div"
      variant="up"
      delay={Math.min(position, 3) * 0.08}
      duration={1}
      amount={0.15}
      className="h-full"
    >
      <Link href={category.href} className="group block h-full">
        {/* El contexto se anade como texto oculto DENTRO del enlace, no como
            `aria-label`: ese atributo sustituye al contenido en lugar de
            ampliarlo y dejaria fuera del nombre accesible el texto que si se
            ve en pantalla (WCAG 2.5.3, «Label in Name»). */}
        {/* Una sola cadena y no trozos con {' '} entre medias: al calcular el
            nombre accesible el navegador descarta los nodos de solo espacio y
            el lector leia «2proyectos publicados». */}
        <span className="sr-only">
          {`Ver los trabajos de ${category.label}. ${count} ${
            count === 1 ? 'proyecto publicado' : 'proyectos publicados'
          }.`}
        </span>

        <MediaFrame
          image={category.cover}
          aspect={wide ? ASPECT.landscape : ASPECT.tall}
          className={wide ? 'lg:aspect-[16/10]' : undefined}
          sizes={
            wide
              ? '(max-width: 1024px) 100vw, 58vw'
              : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw'
          }
          parallax={parallax}
          overlay={28}
          imgClassName="transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.06]"
        />

        <div className="mt-6 flex flex-col gap-3">
          <div className="flex items-center gap-4">
            <span className="eyebrow tabular-nums text-accent">{index}</span>
            <span
              aria-hidden
              className="h-px flex-1 bg-rule transition-colors duration-500 ease-expo group-hover:bg-accent"
            />
            <span className="eyebrow tabular-nums text-fg-faint">
              {String(count).padStart(2, '0')}{' '}
              {count === 1 ? 'trabajo' : 'trabajos'}
            </span>
          </div>

          <h3
            className={cn(
              'text-h3 transition-transform duration-700 ease-expo group-hover:translate-x-2',
              wide && 'lg:text-h2',
            )}
          >
            {category.label}
          </h3>

          <p className="max-w-[46ch] text-body text-fg-muted">
            {category.tagline}
          </p>

          {/* En tactil no hay hover: la senal solo se esconde de lg en adelante. */}
          <span className="mt-1 inline-flex translate-x-0 items-center gap-2 eyebrow text-accent opacity-100 transition-all duration-500 ease-expo lg:-translate-x-2 lg:opacity-0 lg:group-focus-visible:translate-x-0 lg:group-focus-visible:opacity-100 lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
            Ver disciplina
            <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.5} />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}

export function Portfolio() {
  return (
    <Section id="portfolio" tone="blush" aria-labelledby="portfolio-titulo">
      <span
        aria-hidden
        className="pointer-events-none absolute left-3 top-1/3 hidden rotate-180 eyebrow text-fg-faint/60 [writing-mode:vertical-rl] xl:block"
      >
        Portfolio — 03
      </span>

      <div className="grid gap-x-gutter gap-y-12 lg:grid-cols-12 lg:items-end">
        <SectionHeading
          index="03"
          eyebrow="Portfolio"
          title="Cinco formas de contar una marca"
          scriptWords={[4]}
          description="El trabajo está agrupado por disciplina. Entra en la que te interese y verás los encargos completos: qué se propuso, qué se produjo y qué pasó después."
          titleId="portfolio-titulo"
          className="lg:col-span-7"
        />

        <Reveal as="div" variant="fade" delay={0.2} className="lg:col-span-5 lg:pb-2">
          <dl>
            <div className="flex items-baseline justify-between gap-4 border-b hairline pb-3">
              <dt className="eyebrow text-fg-faint">Disciplinas</dt>
              <dd className="eyebrow tabular-nums text-fg-faint">
                {String(categories.length).padStart(2, '0')}
              </dd>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-4 border-b hairline pb-3">
              <dt className="eyebrow text-fg-faint">Trabajos publicados</dt>
              <dd className="eyebrow tabular-nums text-fg-faint">
                {String(projects.length).padStart(2, '0')}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>

      <div className="mt-[clamp(3.5rem,8vw,6rem)] grid grid-cols-1 gap-x-gutter gap-y-[clamp(3.5rem,7vw,6rem)] md:grid-cols-6 lg:grid-cols-12 lg:items-start">
        {PIECES.map((piece) => (
          <article key={piece.category.slug} className={piece.className}>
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
          <span className="script-accent text-accent">tuyo</span>.
        </p>
        <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
          <ButtonLink href="/contacto" variant="outline">
            Escríbeme
          </ButtonLink>
        </div>
      </Reveal>
    </Section>
  )
}
