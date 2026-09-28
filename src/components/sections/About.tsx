import { Parallax } from '@/components/motion/Parallax'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { about } from '@/content/about'
import { site } from '@/content/site'
import { ASPECT } from '@/lib/images'
import { cn, toIndexLabel } from '@/lib/utils'

const TITLE_ID = 'sobre-mi-titulo'

/** Anchos reales de cada retrato por breakpoint, para no bajar el archivo grande. */
const SIZES_PORTRAIT = '(max-width: 640px) 80vw, (max-width: 1024px) 66vw, 28vw'
const SIZES_PORTRAIT_ALT = '(max-width: 640px) 46vw, (max-width: 1024px) 36vw, 18vw'

export function About() {
  // La palabra de fondo sale del proceso para que decoracion y contenido no
  // puedan contradecirse si Daniela reescribe el texto.
  const backdropWord = about.process[0]?.title ?? 'Escuchar'

  return (
    <Section id="sobre-mi" tone="light" aria-labelledby={TITLE_ID}>
      <Parallax
        speed={0.26}
        smooth={false}
        aria-hidden
        // `overflow-hidden`: la palabra va en `whitespace-nowrap` y por debajo de
        // ~820px es mas ancha que el viewport. Sin recorte empuja el scrollWidth
        // del documento y aparece scroll horizontal en movil.
        className="pointer-events-none absolute inset-x-0 top-[46%] -z-10 select-none overflow-hidden"
      >
        <span className="block -translate-x-[0.06em] whitespace-nowrap font-serif text-[clamp(6rem,21vw,17rem)] leading-none tracking-tight text-fg-faint/12 uppercase">
          {backdropWord}
        </span>
      </Parallax>

      <div className="grid gap-x-8 gap-y-20 lg:grid-cols-12">
        {/* Texto primero en el DOM: en movil se lee titular, luego retratos. */}
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
          <SectionHeading
            index={toIndexLabel(0)}
            eyebrow="Sobre mí"
            title="Sobre dajidress"
            scriptWords={[1]}
            titleId={TITLE_ID}
            titleClassName="max-w-[15ch]"
          />

          <Reveal variant="up" delay={0.08} className="mt-6 space-y-1.5 border-l-2 border-accent/40 pl-4">
            <p className="font-serif text-lg sm:text-xl font-medium text-fg">
              ¡Hola! Me llamo Daniela, pero dime <span className="script-accent text-accent text-2xl font-normal">Daji</span>
            </p>
            <p className="eyebrow tracking-wider text-fg-faint">
              Fashion Stylist · Corporate Girl · Dirección Creativa
            </p>
          </Reveal>

          <Stagger
            as="div"
            stagger={0.12}
            delay={0.1}
            amount={0.15}
            className="mt-10 max-w-[56ch] space-y-7 sm:mt-12"
          >
            {about.paragraphs.map((paragraph, index) => {
              if (index === 2 && paragraph.includes(':')) {
                const [boldPart, ...rest] = paragraph.split(':')
                return (
                  <StaggerItem
                    key={paragraph.slice(0, 24)}
                    as="p"
                    variant="up"
                    className="text-body text-fg-muted"
                  >
                    <strong className="font-semibold text-fg">
                      {boldPart}:
                    </strong>{' '}
                    {rest.join(':')}
                  </StaggerItem>
                )
              }

              return (
                <StaggerItem
                  key={paragraph.slice(0, 24)}
                  as="p"
                  variant={index === 0 ? 'blur' : 'up'}
                  className={cn(
                    index === 0
                      ? 'text-lead text-fg first-letter:float-left first-letter:mt-[0.12em] first-letter:mr-3 first-letter:text-[3.6rem] first-letter:leading-[0.72] first-letter:text-accent sm:first-letter:text-[4.75rem]'
                      : 'text-body text-fg-muted',
                  )}
                >
                  {paragraph}
                </StaggerItem>
              )
            })}
          </Stagger>

          <Reveal
            as="div"
            variant="up"
            delay={0.15}
            amount={0.4}
            className="mt-14 flex flex-col items-end gap-3"
          >
            <span aria-hidden className="block h-px w-24 bg-rule" />
            <p className="max-w-[16ch] text-right text-h3 sm:max-w-[20ch]">
              <span
                className="script-accent text-accent"
                // `script-accent` fija interlineado 0.8 para encajar una palabra
                // suelta en un titular; con la firma a dos lineas se solaparian.
                style={{ lineHeight: 1.05 }}
              >
                {about.signature}
              </span>
            </p>
            <span className="eyebrow text-fg-faint">{site.name}</span>
          </Reveal>
        </div>

        {/* Columna de imagen: mas estrecha que la de texto y arrancando mas abajo. */}
        <div className="relative self-start pb-[14%] lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:pt-32 lg:pb-0">
          <span
            aria-hidden
            className="eyebrow absolute -left-7 top-36 hidden text-fg-faint [writing-mode:vertical-rl] xl:block"
          >
            {site.location} — {site.timezone}
          </span>

          <Reveal
            variant="scale"
            duration={1.3}
            amount={0.2}
            className="relative w-[80%] sm:w-[66%] lg:w-full"
          >
            <MediaFrame
              image={about.portrait}
              aspect={ASPECT.tall}
              sizes={SIZES_PORTRAIT}
              parallax={0.12}
            />
          </Reveal>

          {/* El segundo retrato se sale de su columna hacia el aire central. */}
          <Reveal
            variant="blur"
            delay={0.2}
            duration={1.1}
            amount={0.2}
            className="absolute right-0 bottom-0 w-[46%] sm:w-[36%] lg:-right-[22%] lg:-bottom-[10%] lg:w-[58%]"
          >
            <MediaFrame
              image={about.portraitAlt}
              aspect={ASPECT.portrait}
              sizes={SIZES_PORTRAIT_ALT}
              parallax={0.3}
            />
          </Reveal>
        </div>
      </div>

      <Stagger
        as="ul"
        stagger={0.09}
        amount={0.3}
        className="mt-28 grid grid-cols-2 gap-y-10 border-t hairline pt-12 sm:grid-cols-4 lg:mt-40"
      >
        {about.stats.map((stat) => (
          <StaggerItem
            key={stat.label}
            as="li"
            variant="up"
            className="border-l hairline pl-4 sm:pl-6"
          >
            <span className="block text-h2 tabular-nums text-fg">
              {stat.value}
              {stat.suffix ? (
                <span className="text-accent">{stat.suffix}</span>
              ) : null}
            </span>
            <span className="eyebrow mt-3 block max-w-[18ch] text-fg-faint">
              {stat.label}
            </span>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="mt-28 lg:mt-36">
        <Reveal as="div" variant="fade" duration={0.7} className="flex items-center gap-4">
          <span className="eyebrow text-fg-faint">Cómo trabajo</span>
          <span aria-hidden className="h-px flex-1 bg-rule" />
        </Reveal>

        <Stagger
          as="ol"
          stagger={0.1}
          amount={0.2}
          className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {about.process.map((step, index) => (
            <StaggerItem
              key={step.title}
              as="li"
              variant="up"
              className="border-t hairline pt-6 pb-8 sm:pb-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pb-0 lg:pl-6"
            >
              <span className="eyebrow tabular-nums text-accent">
                {toIndexLabel(index)}
              </span>
              <h3 className="mt-4 text-h3">{step.title}</h3>
              <p className="mt-3 max-w-[34ch] text-body text-fg-muted">
                {step.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  )
}
