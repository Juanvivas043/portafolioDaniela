import { ArrowUpRight } from 'lucide-react'

import { ContactForm } from '@/components/forms/ContactForm'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/content/site'
import { socials } from '@/content/socials'

export type ContactProps = {
  className?: string
  /** Permite montar la seccion con otro anchor si se reutiliza fuera de la home. */
  id?: string
}

/** Datos duros. Solo el telefono lleva enlace: los demas no son accionables. */
const DATOS: readonly { label: string; value: string; href?: string }[] = [
  { label: 'Teléfono', value: site.phone, href: `tel:${site.phoneHref}` },
  { label: 'Base', value: site.location },
  { label: 'Zona horaria', value: site.timezone },
]

/**
 * Seccion de contacto.
 *
 * Aporta solo el marco editorial —titular, datos directos, redes y fondo— y
 * compone `<ContactForm>` sin conocer nada de su logica. Por eso el formulario
 * sigue funcionando suelto en un pie de pagina o un modal, y esta seccion sigue
 * siendo el bloque completo cuando se quiere entero.
 */
export function Contact({ className, id = 'contacto' }: ContactProps = {}) {
  const titleId = `${id}-titulo`

  return (
    <Section
      id={id}
      tone="light"
      contained={false}
      aria-labelledby={titleId}
      className={className}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Sin halos ni degradado: la seccion es crema plano. Los dos halos
            estaban para reforzar el degradado que arrancaba en rosa palo, y sin
            el solo ensuciaban el fondo. */}
        {/* `writing-mode` en vez de `rotate`: la caja de layout nace estrecha,
            asi la etiqueta del margen no puede ensanchar la pagina. */}
        <span
          aria-hidden
          // Marginalia decorativa: repite el rotulo de la seccion. Fuera del arbol
          // de accesibilidad no se anuncia dos veces y queda exenta del minimo
          // de contraste, que es lo que permite dejarla en un susurro.
          className="eyebrow absolute top-1/2 right-[1.4vw] hidden -translate-y-1/2 text-fg-faint [writing-mode:vertical-rl] xl:block"
        >
          Hablemos · {site.location}
        </span>
      </div>

      <div className="shell">
        <div className="grid grid-cols-1 gap-x-16 gap-y-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              index="04"
              eyebrow="Contacto"
              title="Cuéntame tu proyecto"
              scriptWords={[0]}
              titleId={titleId}
              description="Escríbeme con lo que tengas: una idea suelta, un brief cerrado o un calendario que hay que llenar. Respondo en menos de 48 horas."
            />

            <Reveal
              as="div"
              variant="up"
              delay={0.12}
              className="mt-14 max-w-xl"
            >
              <p className="eyebrow text-fg-faint">Correo directo</p>
              <a
                href={`mailto:${site.email}`}
                className="group mt-4 inline-block max-w-full"
              >
                {/* Tamano fluido en vez de la escala fija: un correo es una
                    sola palabra sin puntos de corte, asi que si no cabe se
                    partia a mitad («...jimenez.co / m»). Ahora encoge hasta
                    caber y `wrap-break-word` queda solo de red de seguridad
                    para direcciones mucho mas largas. */}
                <span className="block max-w-full text-[clamp(1.375rem,3.1vw,2.75rem)] leading-none wrap-break-word text-fg transition-colors duration-500 ease-expo group-hover:text-fg-muted">
                  {site.email}
                </span>
                {/* Regla base siempre visible; el acento la recorre al pasar. */}
                <span
                  aria-hidden
                  className="relative mt-4 block h-px w-full bg-rule"
                >
                  <span className="absolute inset-0 origin-right scale-x-0 bg-decor transition-transform duration-700 ease-expo group-hover:origin-left group-hover:scale-x-100" />
                </span>
              </a>
            </Reveal>

            <Stagger
              as="ul"
              stagger={0.07}
              delay={0.05}
              className="mt-12 max-w-xl"
            >
              {DATOS.map((dato) => (
                <StaggerItem
                  as="li"
                  key={dato.label}
                  className="flex items-baseline justify-between gap-6 border-t hairline py-4"
                >
                  <span className="eyebrow shrink-0 text-fg-faint">
                    {dato.label}
                  </span>
                  <span className="text-right text-body text-fg">
                    {dato.href ? (
                      <a
                        href={dato.href}
                        className="tabular-nums underline decoration-current underline-offset-[6px] transition-colors duration-300 hover:text-fg-muted hover:decoration-current"
                      >
                        {dato.value}
                      </a>
                    ) : (
                      dato.value
                    )}
                  </span>
                </StaggerItem>
              ))}

              <StaggerItem
                as="li"
                className="flex items-baseline justify-between gap-6 border-y hairline py-4"
              >
                <span className="eyebrow shrink-0 text-fg-faint">Estado</span>
                <span className="flex items-center gap-3 text-right text-body text-fg">
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 animate-pulse-soft rounded-full bg-decor"
                  />
                  {site.availability}
                </span>
              </StaggerItem>
            </Stagger>

            <Stagger
              as="ul"
              stagger={0.06}
              className="mt-16 grid grid-cols-2 sm:grid-cols-4"
            >
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <StaggerItem
                    as="li"
                    key={social.label}
                    className="border-t hairline sm:border-l sm:px-5 sm:first:border-l-0 sm:first:pl-0"
                  >
                    <div className="flex items-start gap-3 py-5">
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.25}
                        className="mt-0.5 size-4 shrink-0 text-accent"
                      />
                      <span className="min-w-0">
                        {social.href ? <a href={social.href} target="_blank" rel="noopener noreferrer" className="eyebrow block text-fg-faint underline underline-offset-4">{social.label}</a> : <span className="eyebrow block text-fg-faint">{social.label}</span>}
                        <span className="mt-1.5 block truncate text-[0.9375rem] text-fg-muted">
                          {social.handle}
                        </span>
                      </span>
                    </div>
                  </StaggerItem>
                )
              })}
            </Stagger>
          </div>

          {/*
            La columna 7 queda vacia a proposito: es el aire que rompe la
            simetria entre los datos y el formulario. El panel oscuro no es
            decorativo: sobre el ciruela, el barrido del boton de envio
            (wine-deep) se confundiria con el fondo de la seccion.
          */}
          <Reveal
            as="div"
            variant="blur"
            delay={0.1}
            amount={0.15}
            className="lg:col-span-5 lg:col-start-8 lg:mt-32"
          >
            {/* El panel va en vinotinto para que el formulario sea lo que
                destaque de la seccion. Declara su propio `data-tone`, asi que
                las etiquetas, los filetes, el borde de foco y el boton de envio
                se recolocan solos: el formulario no sabe sobre que fondo esta. */}
            <div
              data-tone="wine"
              className="relative bg-surface p-7 text-fg sm:p-10"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-decor/60"
              />
              <p className="eyebrow flex items-center gap-2 text-fg-faint">
                Formulario
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="size-3.5 text-accent"
                />
              </p>
              <h3 className="mt-4 text-h3 leading-tight text-fg">
                Deja tu mensaje y{' '}
                <span className="script-accent text-accent">te respondo</span>
              </h3>
              <ContactForm className="mt-9" />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
