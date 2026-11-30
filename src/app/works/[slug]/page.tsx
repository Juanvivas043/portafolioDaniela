import { RunwayStyling } from '@/components/sections/RunwayStyling'
import { BrandStyling } from '@/components/sections/BrandStyling'
import { VideoclipStyling } from '@/components/sections/VideoclipStyling'
import { ContentCreation } from '@/components/sections/ContentCreation'
import { ImageAdvisory } from '@/components/sections/ImageAdvisory'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { MediaGallery } from '@/components/ui/MediaGallery'
import { services } from '@/content/services'
import { site } from '@/content/site'

type Props = { params: Promise<{ slug: string }> }
const individualServices = services.filter(service => !service.featured)
export const dynamicParams = false
export function generateStaticParams() { return individualServices.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = individualServices.find(item => item.slug === slug)
  if (!service) notFound()
  return { title: service.title, description: service.description,
    alternates: { canonical: service.href },
    openGraph: { type: 'website', url: `${site.url}${service.href}`, title: `${service.title} — ${site.name}`, description: service.description } }
}
export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = individualServices.find(item => item.slug === slug)
  if (!service) notFound()
  if (service.slug === 'styling-desfiles-de-moda') return <><Header /><main id="contenido"><RunwayStyling /></main><Footer /></>
  if (service.slug === 'styling-para-marcas') return <><Header /><main id="contenido"><BrandStyling service={service} /></main><Footer /></>
  if (service.slug === 'styling-videoclips') return <><Header /><main id="contenido"><VideoclipStyling service={service} /></main><Footer /></>
  if (service.slug === 'creacion-de-contenido') return <><Header /><main id="contenido"><ContentCreation /></main><Footer /></>
  if (service.slug === 'asesorias-de-imagen') return <><Header /><main id="contenido"><ImageAdvisory service={service} /></main><Footer /></>
  return <><Header /><main id="contenido">
    <Section id={service.slug} className="pt-40" aria-labelledby="servicio-titulo">
      <p className="eyebrow text-accent">Servicios · {site.firstName} {site.lastName}</p>
      <h1 id="servicio-titulo" className="mt-8 max-w-[18ch] text-h1">{service.title}</h1>
      <p className="mt-8 max-w-[58ch] text-lead text-fg-muted">{service.description}</p>
      <MediaGallery items={service.gallery} layout={service.slug === 'asesorias-de-imagen' ? 'collage' : 'grid'} />
      <div className="mt-16 flex flex-wrap items-center justify-between gap-8 border-t hairline pt-10">
        <p className="text-h3">Démosle forma a tu próxima idea.</p>
        <ButtonLink href="/contacto" variant="primary">Hablemos</ButtonLink>
      </div>
    </Section>
  </main><Footer /></>
}
