import { ArrowUpRight } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ButtonLink } from '@/components/ui/Button'
import { featuredServices } from '@/content/services'
import { toIndexLabel } from '@/lib/utils'

export function Services() {
  return <Section id="servicios" aria-labelledby="servicios-titulo">
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <SectionHeading className="lg:col-span-7" index="02" eyebrow="Servicios"
        title="Tu fórmula visual con intención" scriptWords={[4]} titleId="servicios-titulo" />
      <p className="max-w-[38ch] text-body text-fg-muted lg:col-span-4 lg:col-start-9 lg:self-end">
        Your Signature Formula: un programa de styling para construir una imagen personal auténtica, reconocible y con intención.
      </p>
    </div>
    <div className="mt-20 border-b hairline lg:mt-28">
      {featuredServices.map((service, index) => <details key={service.slug} open name="servicios-home" className="group border-t hairline">
        <summary className="flex cursor-pointer list-none items-center gap-6 py-7 marker:content-none sm:gap-10 sm:py-10 [&::-webkit-details-marker]:hidden">
          <span className="eyebrow text-fg-faint">{toIndexLabel(index)}</span>
          <h3 className="flex-1 text-h3 text-fg">{service.title}</h3>
          <span aria-hidden className="text-3xl text-accent transition-transform duration-300 motion-safe:group-open:rotate-45">+</span>
        </summary>
        <div className="max-w-3xl pb-10 sm:pl-16">
          <p className="text-lead text-fg-muted">{service.description}</p>
          <ButtonLink href={service.href} variant="ghost" className="mt-6">Descubrir servicio <ArrowUpRight aria-hidden className="size-4" /></ButtonLink>
        </div>
      </details>)}
    </div>
    <div className="mt-12"><ButtonLink href="/servicios/your-signature-formula" variant="primary">Ver programa completo <ArrowUpRight aria-hidden className="size-4" /></ButtonLink></div>
  </Section>
}
