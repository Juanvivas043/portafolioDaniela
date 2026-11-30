import { Reveal } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { MediaPiece } from '@/components/ui/MediaGallery'
import { brandCampaigns } from '@/content/brand-campaigns'
import type { Service } from '@/types'

export function BrandStyling({ service }: { service: Service }) {
  return <>
    <Section id="styling-para-marcas" className="pt-32 pb-12 lg:pt-40" aria-labelledby="marcas-titulo">
      <p className="eyebrow text-fg-faint">Works / Styling para marcas</p>
      <Reveal variant="up" amount={0}>
        <h1 id="marcas-titulo" className="mt-8 text-h1">Styling para <span className="script-accent text-accent">marcas.</span></h1>
        <p className="mt-8 max-w-[55ch] text-lead text-fg-muted">{service.description}</p>
      </Reveal>
    </Section>
    {brandCampaigns.map((campaign, index) => <Section key={campaign.id} id={campaign.id} aria-labelledby={`${campaign.id}-titulo`}>
      <div className="grid items-end gap-8 border-t hairline pt-8 lg:grid-cols-12">
        <Reveal variant="up" className="lg:col-span-8">
          <p className="eyebrow text-fg-faint">{String(index + 1).padStart(2, '0')} / Campaña</p>
          <h2 id={`${campaign.id}-titulo`} className="mt-5 max-w-[22ch] text-h2">{campaign.title}</h2>
        </Reveal>
        <Reveal variant="fade" className="lg:col-span-4 lg:justify-self-end">
          <p className="text-h3 text-accent">{campaign.brand}</p><p className="eyebrow mt-3 text-fg-faint">{campaign.credit}</p>
        </Reveal>
      </div>
      <div className="mt-14 grid items-start gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {campaign.images.map((image, i) => <Reveal key={image.id} variant="up" delay={(i % 3) * 0.08} className={i % 3 === 1 ? 'lg:pt-12' : ''}>
          <MediaPiece item={image} />
        </Reveal>)}
      </div>
    </Section>)}
    <Section id="contacto-marcas">
      <Reveal variant="up" className="flex flex-wrap items-center justify-between gap-8 border-t hairline pt-10">
        <h2 className="max-w-[24ch] text-h3">Una imagen que se sienta <span className="script-accent text-accent">tu marca.</span></h2>
        <ButtonLink href="/contacto" variant="primary">Hablemos de tu campaña</ButtonLink>
      </Reveal>
    </Section>
  </>
}
