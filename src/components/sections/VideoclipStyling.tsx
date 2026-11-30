import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { imageUrl } from '@/lib/images'
import type { Service } from '@/types'

export function VideoclipStyling({ service }: { service: Service }) {
  return <Section id="styling-videoclips" className="overflow-hidden pt-32 lg:pt-40" aria-labelledby="videoclips-titulo">
    <p className="eyebrow text-fg-faint">Works / Styling Videoclips</p>
    <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
      <Reveal variant="up" amount={0} className="lg:col-span-4">
        <p className="eyebrow text-accent">Vestuario en escena</p>
        <h1 id="videoclips-titulo" className="mt-6 text-h1">Styling<br /><span className="script-accent text-accent">Videoclips</span></h1>
        <div className="mt-8 border-t hairline pt-5">
          <a href="https://www.instagram.com/luispinamusic/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-body text-accent underline underline-offset-4">@luispinamusic <ArrowUpRight aria-hidden className="size-4" /></a>
          <p className="eyebrow mt-3 text-fg-faint">Estilismo</p>
        </div>
        <p className="mt-7 max-w-[32ch] text-body text-fg-muted">{service.description}</p>
      </Reveal>
      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-3 lg:col-span-8">
        {service.gallery.map((item, index) => item.type === 'image' ? <Reveal key={item.id} variant="up" delay={index * 0.1} amount={0.1} className={index === 1 ? 'sm:pt-10' : ''}>
          <figure className="mx-auto w-full" style={{ maxWidth: item.width }}>
            <div className="relative overflow-hidden bg-surface-alt sm:aspect-[9/16]">
              <Image src={imageUrl(item.src)} alt={item.alt} width={item.width} height={item.height} unoptimized
                sizes="(max-width: 639px) 90vw, (max-width: 1023px) 30vw, 22vw"
                className="h-auto w-full sm:h-full sm:object-cover" />
            </div>
            <figcaption className="eyebrow mt-4 text-fg-faint">{String(index + 1).padStart(2, '0')} / En el set</figcaption>
          </figure>
        </Reveal> : null)}
      </div>
    </div>
    <Reveal variant="fade" className="mt-20 flex flex-wrap items-center justify-between gap-8 border-t hairline pt-10">
      <p className="text-h3">El vestuario también <span className="script-accent text-accent">cuenta la historia.</span></p>
      <ButtonLink href="/contacto" variant="primary">Hablemos de tu videoclip <ArrowUpRight aria-hidden className="size-4" /></ButtonLink>
    </Reveal>
  </Section>
}
