import { TestimonialWall } from '@/components/sections/Testimonials'
import { testimonials } from '@/content/testimonials'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { SplitText } from '@/components/motion/SplitText'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { MediaPiece } from '@/components/ui/MediaGallery'
import type { Service } from '@/types'

export function ImageAdvisory({ service }: { service: Service }) {
  return <>
    <Section id="asesorias-de-imagen" className="overflow-hidden pt-32 lg:pt-40" aria-labelledby="servicio-titulo">
      <p className="eyebrow text-fg-faint">Works / Asesorías de Imagen</p>
      <div className="mt-12 grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal variant="fade" amount={0}><p className="eyebrow text-accent">Tu imagen. Tu manera de habitarla.</p></Reveal>
          <h1 id="servicio-titulo" className="mt-6 text-h1">
            <SplitText text="Volver a" amount={0} className="block" />
            <SplitText text="reconocerte." amount={0} delay={0.12} className="script-accent block text-accent" />
          </h1>
          <Reveal variant="up" amount={0} delay={0.2}>
            <p className="mt-8 max-w-[38ch] text-lead text-fg-muted">{service.description}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <ButtonLink href="/contacto" variant="primary">Quiero mi asesoría <ArrowUpRight aria-hidden className="size-4" /></ButtonLink>
              <a href="#transformaciones" className="eyebrow inline-flex items-center gap-3 text-accent">Ver los cambios <ArrowDown aria-hidden className="size-4" /></a>
            </div>
          </Reveal>
        </div>
        <div className="relative grid grid-cols-2 items-start gap-4 pb-8 sm:gap-6 lg:col-span-6">
          {service.gallery.slice(0, 2).map((item, i) => <Reveal key={item.id} variant="up" delay={i * 0.15} amount={0.1} className={i ? 'pt-16' : ''}>
            <div className={i ? 'rotate-2' : '-rotate-2'}><MediaPiece item={item} /></div>
          </Reveal>)}
          <p className="eyebrow absolute bottom-0 left-0 text-fg-faint">Antes / Después · Cambios reales</p>
        </div>
      </div>
    </Section>

    <Section id="transformaciones" aria-labelledby="cambios-titulo">
      <div className="grid gap-8 border-t hairline pt-8 md:grid-cols-2 md:items-end">
        <Reveal variant="up"><p className="eyebrow text-accent">01 / El cambio se ve</p><h2 id="cambios-titulo" className="mt-5 text-h2">La misma persona.<br /><span className="script-accent text-accent">Otra mirada.</span></h2></Reveal>
        <Reveal variant="fade"><p className="max-w-[36ch] text-lead text-fg-muted md:ml-auto">No hay una sola forma de vestir con intención. Cada proceso parte de una historia diferente: la tuya.</p></Reveal>
      </div>
      <div className="mx-auto mt-16 grid max-w-5xl items-center gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {service.gallery.slice(2).map((item, i) => <Reveal key={item.id} variant="up" delay={(i % 3) * 0.08} className={i % 3 === 1 ? 'lg:pt-20' : ''}>
          <div className={i % 2 ? 'rotate-1' : '-rotate-1'}><MediaPiece item={item} /></div>
          <p className="eyebrow mt-5 text-center text-fg-faint">{String(i + 3).padStart(2, '0')} / Una nueva perspectiva</p>
        </Reveal>)}
      </div>
    </Section>

    <Section id="testimonios-asesoria" aria-labelledby="testimonios-asesoria-titulo">
      <Reveal variant="up"><p className="eyebrow text-accent">Experiencias reales</p><h2 id="testimonios-asesoria-titulo" className="mt-5 text-h2">Lo que cuentan <span className="script-accent text-accent">mis clientas.</span></h2></Reveal>
      <TestimonialWall items={testimonials.filter(item => item.serviceSlug === service.slug)} />
    </Section>
    <Section id="contacto-asesoria">
      <Reveal variant="up" className="mt-20 border-t hairline pt-12 text-center">
        <p className="eyebrow text-fg-faint">El siguiente cambio empieza contigo</p>
        <h2 className="mx-auto mt-6 max-w-[20ch] text-h2">Hagamos espacio para <span className="script-accent text-accent">tu estilo.</span></h2>
        <ButtonLink href="/contacto" variant="primary" className="mt-8">Hablemos de tu imagen <ArrowUpRight aria-hidden className="size-4" /></ButtonLink>
      </Reveal>
    </Section>
  </>
}
