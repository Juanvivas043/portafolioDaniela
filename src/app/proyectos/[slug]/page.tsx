import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Parallax } from '@/components/motion/Parallax'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { SplitText } from '@/components/motion/SplitText'
import { ButtonLink } from '@/components/ui/Button'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'
import { categoryLabel, getProjectBySlug, projects } from '@/content/projects'
import { site } from '@/content/site'
import { socials } from '@/content/socials'
import { ASPECT, SIZES } from '@/lib/images'
import { cn, toIndexLabel } from '@/lib/utils'
import type { Project } from '@/types'

/** Fuera del inventario no hay nada que servir: 404 en vez de render dinamico. */
export const dynamicParams = false

type PageParams = { slug: string }
type PageProps = { params: Promise<PageParams> }

export function generateStaticParams(): PageParams[] {
  return projects.map((project) => ({ slug: project.slug }))
}

/** Recorta en el ultimo espacio para no partir palabras en el snippet de SEO. */
function summarize(text: string, max = 165) {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return { title: 'Proyecto no encontrado' }
  }

  const description = summarize(`${project.tagline}. ${project.description}`)
  const url = `${site.url}/proyectos/${project.slug}`

  return {
    title: `${project.title} · ${project.client}`,
    description,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: {
      type: 'article',
      locale: 'es_ES',
      url,
      title: `${project.title} — ${project.client}`,
      description,
      images: [
        {
          url: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
          alt: project.cover.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — ${project.client}`,
      description,
      images: [project.cover.src],
    },
  }
}

/**
 * Barra superior de las paginas de detalle.
 *
 * El `Header` del sitio navega con anchors relativos (`#servicios`), que desde
 * `/proyectos/...` apuntarian a esta misma ruta y no llevarian a ninguna parte.
 * Esta barra usa rutas absolutas a la home y mantiene el mismo lenguaje visual.
 */
function ProjectBar() {
  return (
    <>
      <a
        href="#contenido"
        className="eyebrow sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-blush focus:px-4 focus:py-3 focus:text-ink"
      >
        Saltar al contenido
      </a>

      <header className="fixed inset-x-0 top-0 z-90">
        <div aria-hidden className="glass hairline absolute inset-0 -z-10 border-b" />
        <div className="shell flex items-center justify-between gap-6 py-4">
          <Link
            href="/"
            className="text-[1.375rem] leading-none whitespace-nowrap text-fg transition-opacity duration-500 ease-expo hover:opacity-70 sm:text-[1.5rem]"
          >
            {site.firstName} <span className="script-accent text-accent">{site.lastName}</span>
          </Link>

          <nav aria-label="Navegación" className="flex items-center gap-6 sm:gap-9">
            <Link
              href="/#portfolio"
              className="group eyebrow relative inline-flex items-center gap-2 py-1 text-fg-muted transition-colors duration-500 ease-expo hover:text-fg-muted"
            >
              <ArrowLeft
                aria-hidden
                className="size-3.5 shrink-0 transition-transform duration-500 ease-expo group-hover:-translate-x-1"
                strokeWidth={1.5}
              />
              Portfolio
            </Link>
            <Link
              href="/#contacto"
              className="group eyebrow relative py-1 text-fg-muted transition-colors duration-500 ease-expo hover:text-fg"
            >
              Contacto
              <span
                aria-hidden
                className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-expo group-hover:origin-left group-hover:scale-x-100"
              />
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}

/** Cierre de las paginas de detalle. Enlaza siempre a rutas de la home. */
function ProjectFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="hairline relative isolate border-t bg-surface text-fg">
      <div className="shell flex flex-wrap items-end justify-between gap-x-12 gap-y-10 py-16">
        <div>
          <p className="eyebrow text-fg-faint">Hablemos</p>
          <a
            href={`mailto:${site.email}`}
            className="group mt-4 inline-block max-w-full text-h3 leading-tight wrap-break-word text-fg-muted transition-colors duration-500 ease-expo hover:text-fg"
          >
            <span className="relative inline-block">
              {site.email}
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-100 bg-current transition-transform duration-500 ease-expo group-hover:origin-left group-hover:scale-x-0"
              />
            </span>
          </a>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {socials.map((social) => {
            const Icon = social.icon
            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eyebrow inline-flex items-center gap-2 text-fg-muted transition-colors duration-400 ease-expo hover:text-fg-muted"
                >
                  <Icon aria-hidden className="size-3.5 shrink-0" strokeWidth={1.5} />
                  {social.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="hairline border-t">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6">
          <p className="eyebrow text-fg-faint">
            © {year} {site.name}
          </p>
          <Link
            href="/"
            className="group eyebrow relative inline-flex items-center gap-2 text-fg-muted transition-colors duration-400 ease-expo hover:text-fg"
          >
            Volver al inicio
            <ArrowUpRight
              aria-hidden
              className="size-3.5 shrink-0 transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
            <span
              aria-hidden
              className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-expo group-hover:origin-left group-hover:scale-x-100"
            />
          </Link>
        </div>
      </div>
    </footer>
  )
}

/** Salto al proyecto contiguo. `direction` decide de que lado cae la flecha. */
function AdjacentLink({
  project,
  direction,
  label,
}: {
  project: Project
  direction: 'prev' | 'next'
  label: string
}) {
  const isNext = direction === 'next'
  const Arrow = isNext ? ArrowRight : ArrowLeft

  return (
    <Link
      href={`/proyectos/${project.slug}`}
      className={cn(
        'group hairline flex flex-col gap-3 border-t py-8 transition-colors duration-500 ease-expo hover:text-fg-muted sm:py-10',
        isNext ? 'sm:items-end sm:text-right' : 'sm:items-start',
      )}
    >
      <span className="eyebrow inline-flex items-center gap-2.5 text-fg-faint">
        {isNext ? null : (
          <Arrow
            aria-hidden
            className="size-3.5 shrink-0 transition-transform duration-500 ease-expo group-hover:-translate-x-1.5"
            strokeWidth={1.5}
          />
        )}
        {label}
        {isNext ? (
          <Arrow
            aria-hidden
            className="size-3.5 shrink-0 transition-transform duration-500 ease-expo group-hover:translate-x-1.5"
            strokeWidth={1.5}
          />
        ) : null}
      </span>

      <span className="text-h3 leading-tight text-fg transition-colors duration-500 ease-expo group-hover:text-fg-muted">
        {project.title}
      </span>
      <span className="eyebrow text-fg-faint">{project.client}</span>
    </Link>
  )
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) notFound()

  const index = projects.findIndex((item) => item.slug === project.slug)
  // Recorrido circular: desde la primera pieza «anterior» lleva a la ultima.
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  const [first, second] = project.gallery
  const results = project.results ?? []

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: project.title,
    description: project.description,
    url: `${site.url}/proyectos/${project.slug}`,
    image: `${site.url}${project.cover.src}`,
    genre: project.category,
    dateCreated: project.year,
    creator: { '@type': 'Person', name: site.name, url: site.url },
    about: { '@type': 'Organization', name: project.client },
  }

  return (
    <>
      <ProjectBar />

      <main id="contenido">
        {/* Portada a sangre. El titular vive fuera de la figura y se apoya
            sobre el lavado inferior, no dentro del <figure>. */}
        <section className="relative isolate">
          <MediaFrame
            image={project.cover}
            aspect="h-[72svh] min-h-[26rem] sm:h-[86svh]"
            sizes={SIZES.full}
            priority
            parallax={0.14}
            overlay={88}
            className="w-full"
          />

          <div className="shell pointer-events-none absolute inset-x-0 bottom-0 pb-10 sm:pb-16">
            <Reveal
              as="div"
              variant="fade"
              duration={0.8}
              amount={0.1}
              className="flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <span className="eyebrow tabular-nums text-accent">
                {toIndexLabel(index)}
              </span>
              <span className="eyebrow text-fg-faint">{categoryLabel[project.category]}</span>
              <span aria-hidden className="hidden h-px w-16 bg-rule sm:block" />
              <span className="eyebrow tabular-nums text-fg-faint">{project.year}</span>
            </Reveal>

            <h1 className="mt-6 max-w-[16ch] text-hero text-fg">
              <SplitText
                as="span"
                text={project.title}
                delay={0.1}
                amount={0.1}
                className="block"
              />
            </h1>

            <Reveal
              as="p"
              variant="up"
              delay={0.3}
              amount={0.1}
              className="mt-6 max-w-[42ch] text-lead text-fg-muted"
            >
              {project.tagline}
            </Reveal>
          </div>
        </section>

        {/* Ficha tecnica: columna estrecha a la izquierda, texto largo a la
            derecha y aire deliberado entre ambas. */}
        <section className="relative isolate bg-surface py-section">
          <span
            aria-hidden
            className="eyebrow absolute top-40 left-3 hidden text-fg-faint [writing-mode:vertical-rl] xl:block"
          >
            {project.client} — {project.year}
          </span>

          <div className="shell grid gap-x-8 gap-y-16 lg:grid-cols-12">
            <Stagger
              as="ul"
              stagger={0.1}
              amount={0.2}
              className="flex flex-col gap-8 lg:col-span-3"
            >
              <StaggerItem as="li" variant="up">
                <p className="eyebrow text-fg-faint">Cliente</p>
                <p className="mt-2 text-h3 leading-tight text-fg">{project.client}</p>
              </StaggerItem>
              <StaggerItem as="li" variant="up">
                <p className="eyebrow text-fg-faint">Año</p>
                <p className="mt-2 text-h3 leading-tight tabular-nums text-fg">
                  {project.year}
                </p>
              </StaggerItem>
              <StaggerItem as="li" variant="up">
                <p className="eyebrow text-fg-faint">Categoría</p>
                <p className="mt-2 text-h3 leading-tight text-fg">{categoryLabel[project.category]}</p>
              </StaggerItem>
              <StaggerItem as="li" variant="up">
                <p className="eyebrow text-fg-faint">Rol</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.role.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </StaggerItem>
            </Stagger>

            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal as="p" variant="fade" duration={0.7} className="eyebrow text-fg-faint">
                El proyecto
              </Reveal>

              <Reveal
                as="p"
                variant="blur"
                delay={0.1}
                amount={0.15}
                className="mt-8 max-w-[58ch] text-lead text-fg first-letter:float-left first-letter:mt-[0.12em] first-letter:mr-3 first-letter:text-[3.6rem] first-letter:leading-[0.72] first-letter:text-accent sm:first-letter:text-[4.75rem]"
              >
                {project.description}
              </Reveal>

              {project.externalUrl ? (
                <Reveal as="div" variant="up" delay={0.2} className="mt-12">
                  <ButtonLink href={project.externalUrl} external variant="outline">
                    Ver la pieza publicada
                    <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
                  </ButtonLink>
                </Reveal>
              ) : null}
            </div>
          </div>
        </section>

        {results.length > 0 ? (
          <section className="relative isolate bg-surface-alt py-section">
            <div className="shell">
              <SectionHeading
                eyebrow="Resultados"
                title="Lo que dejó la pieza"
                scriptWords={[4]}
                titleAs="h2"
                titleClassName="text-h2 max-w-[14ch]"
                className="max-w-[42ch]"
              />

              <Stagger
                as="ul"
                stagger={0.14}
                delay={0.1}
                amount={0.2}
                className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
              >
                {results.map((result, i) => (
                  <StaggerItem
                    key={result.label}
                    as="li"
                    variant="up"
                    className={cn(
                      'hairline border-t pt-6',
                      i === 1 && 'lg:mt-14',
                      i === 2 && 'lg:mt-28',
                    )}
                  >
                    <p className="text-h1 leading-none tabular-nums text-fg-muted">
                      {result.value}
                    </p>
                    <p className="mt-5 max-w-[24ch] text-body text-fg-muted">
                      {result.label}
                    </p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        ) : null}

        {/* Galeria: retrato desplazado a una columna y panoramica a sangre. */}
        <section className="relative isolate bg-surface py-section">
          {first ? (
            <div className="shell grid gap-x-8 gap-y-10 lg:grid-cols-12">
              <Reveal
                variant="scale"
                duration={1.3}
                amount={0.15}
                className="lg:col-span-6 lg:col-start-2"
              >
                <MediaFrame
                  image={first}
                  aspect={ASPECT.tall}
                  sizes={SIZES.half}
                  parallax={0.12}
                />
              </Reveal>

              <Reveal
                as="div"
                variant="up"
                delay={0.15}
                amount={0.3}
                className="self-end lg:col-span-3 lg:col-start-9 lg:pb-6"
              >
                <span aria-hidden className="block h-px w-16 bg-rule" />
                <p className="mt-5 max-w-[28ch] text-body text-fg-muted">{first.alt}</p>
              </Reveal>
            </div>
          ) : null}

          {second ? (
            <Reveal
              variant="blur"
              duration={1.2}
              amount={0.15}
              className="mt-20 px-gutter sm:mt-32"
            >
              <MediaFrame
                image={second}
                aspect={ASPECT.wide}
                sizes={SIZES.full}
                parallax={0.18}
              />
            </Reveal>
          ) : null}

          <Parallax
            speed={0.24}
            smooth={false}
            aria-hidden
            className="pointer-events-none mt-12 select-none overflow-hidden"
          >
            <span className="block whitespace-nowrap px-gutter font-serif text-[clamp(4rem,15vw,12rem)] leading-none tracking-tight text-fg-faint uppercase">
              {project.client}
            </span>
          </Parallax>
        </section>

        {/* Piezas contiguas. */}
        <section className="relative isolate bg-surface pb-section">
          <div className="shell">
            <SectionHeading
              eyebrow="Seguir mirando"
              title="Otras piezas del portafolio"
              scriptWords={[1]}
              titleAs="h2"
              titleClassName="text-h2 max-w-[16ch]"
            />

            <div className="mt-14 grid gap-x-12 sm:grid-cols-2">
              {previous ? (
                <AdjacentLink project={previous} direction="prev" label="Anterior" />
              ) : null}
              {next ? <AdjacentLink project={next} direction="next" label="Siguiente" /> : null}
            </div>
          </div>
        </section>

        {/* Cierre calido, el mismo tono que la seccion de contacto de la home. */}
        <section data-tone="plum" className="relative isolate bg-surface py-section text-fg-muted">
          <div className="shell grid gap-x-8 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal as="p" variant="fade" duration={0.7} className="eyebrow text-fg-faint">
                ¿Y lo tuyo?
              </Reveal>
              <h2 className="mt-6 max-w-[14ch] text-h1 text-fg">
                <SplitText
                  as="span"
                  text="Cuéntame qué quieres contar"
                  scriptWords={[3]}
                  delay={0.08}
                  className="block"
                />
              </h2>
            </div>

            <Reveal
              as="div"
              variant="up"
              delay={0.2}
              className="flex flex-wrap items-end gap-5 lg:col-span-4 lg:col-start-9 lg:justify-end"
            >
              <ButtonLink href="/#contacto" variant="primary" size="lg">
                Escribir a Daniela
                <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
              </ButtonLink>
              <ButtonLink href="/#portfolio" variant="ghost">
                Ver todo el portfolio
              </ButtonLink>
            </Reveal>
          </div>
        </section>
      </main>

      <ProjectFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  )
}
