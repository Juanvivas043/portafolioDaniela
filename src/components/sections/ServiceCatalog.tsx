import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { workCategories } from '@/content/services'

export function ServiceCatalog() {
  return (
    <Section id="catalogo-works" tone="light" aria-labelledby="works-titulo">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <SectionHeading className="lg:col-span-7" eyebrow="Works"
          title="Una mirada, muchas formas de crear" scriptWords={[1]} titleId="works-titulo" />
        <p className="max-w-[38ch] text-lead text-fg-muted lg:col-span-4 lg:col-start-9">
          Una selección de asesorías, contenido y estilismo. Explora los proyectos y las historias detrás de cada trabajo.
        </p>
      </div>
      <ul className="mt-16 grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-20">
        {workCategories.map(service => (
          <li key={service.slug} className="min-w-0">
            <Reveal variant="fade" duration={0.6} amount={0.1}>
              <Link href={service.href} className="group block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-current">
                <div className="border border-wine/10 bg-white p-2 pb-8 shadow-sm transition-transform duration-300 motion-safe:group-hover:-translate-y-1 sm:p-3 sm:pb-10">
                  <div className={`relative flex aspect-[3/4] items-center justify-center overflow-hidden ${service.featured ? 'bg-wine' : 'bg-surface-alt'}`}>
                    {service.cover ? <Image src={service.cover.src} alt={service.cover.alt} fill
                      quality={90}
                      unoptimized={service.slug === 'asesorias-de-imagen'}
                      sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 28vw"
                      className="object-cover object-center" /> : null}
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <span className="eyebrow block min-h-5 text-fg-faint">{service.featured ? 'Programa insignia' : ''}</span>
                  <h3 className="mt-2 text-h3 text-accent underline decoration-current/30 underline-offset-8 group-hover:decoration-current">{service.title}</h3>
                  <p className="mt-4 text-body text-fg-muted">{service.summary}</p>
                  <span className="eyebrow mt-5 inline-flex items-center gap-2 text-accent">Ver trabajos <ArrowUpRight aria-hidden className="size-4" /></span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
