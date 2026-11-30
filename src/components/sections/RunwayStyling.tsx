import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { runwayGallery } from '@/content/runway-gallery'
import { imageUrl } from '@/lib/images'

export function RunwayStyling() {
  return <Section id="styling-desfiles-de-moda" className="overflow-hidden pt-32 lg:pt-40" aria-labelledby="desfiles-titulo">
    <p className="eyebrow text-fg-faint">Works / Desfiles de moda</p>
    <div className="mt-12 grid gap-12 xl:grid-cols-12 xl:items-center">
      <Reveal variant="up" amount={0} className="xl:col-span-4">
        <p className="eyebrow text-accent">De la idea a la pasarela</p>
        <h1 id="desfiles-titulo" className="mt-6 text-h1">Styling<br /><span className="script-accent text-accent">Desfiles de moda</span></h1>
        <a href="https://www.instagram.com/amfashiongroup_/" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-body text-accent underline underline-offset-4">@AMFASHIONGROUP_ <ArrowUpRight aria-hidden className="size-4" /></a>
        <p className="eyebrow mt-3 text-fg-faint">Estilismo</p>
        <p className="mt-7 max-w-[36ch] text-body text-fg-muted">Cada look forma parte de una misma historia. Prendas, accesorios y siluetas que encuentran su lugar antes de salir a escena.</p>
      </Reveal>
      <div className="runway-mosaic xl:col-span-8" aria-label="Estilismo, backstage y pasarela">
        {runwayGallery.map((item, i) => item.type === 'image' ? <Reveal key={item.id} variant="fade" delay={(i % 4) * 0.06} amount={0.05} className={`runway-tile runway-${item.id}`}>
          <Image src={imageUrl(item.src)} alt={item.alt} width={item.width} height={item.height} unoptimized
            sizes="(max-width: 639px) 50vw, 30vw" className="h-full w-full object-cover" />
        </Reveal> : null)}
      </div>
    </div>
    <Reveal variant="up" className="mt-20 flex flex-wrap items-center justify-between gap-8 border-t hairline pt-10">
      <h2 className="max-w-[22ch] text-h3">Una colección. Muchas piezas. <span className="script-accent text-accent">Una misma mirada.</span></h2>
      <ButtonLink href="/contacto" variant="primary">Hablemos de tu desfile</ButtonLink>
    </Reveal>
  </Section>
}
