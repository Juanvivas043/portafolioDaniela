import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { MediaPiece } from '@/components/ui/MediaGallery'
import type { Testimonial } from '@/types'
import { testimonials } from '@/content/testimonials'

export function Testimonials() {
  return <Section id="works" className="pt-40" aria-labelledby="works-titulo">
    <p className="eyebrow text-accent">Works · Testimonios</p>
    <h1 id="works-titulo" className="mt-8 max-w-[18ch] text-h1">Historias que hablan por sí mismas</h1>
    <p className="mt-8 max-w-[48ch] text-lead text-fg-muted">Las palabras y experiencias de quienes han confiado en mi trabajo.</p>
    <TestimonialWall items={testimonials} />
    <div className="mt-16 flex flex-wrap items-center justify-between gap-8 border-t hairline pt-10">
      <p className="text-h3">Tu historia también empieza con una conversación.</p>
      <ButtonLink href="/contacto" variant="primary">Escríbeme</ButtonLink>
    </div>
  </Section>
}

/** Mismo contenido en Works y en la pagina del servicio, sin duplicar datos. */
export function TestimonialWall({ items }: { items: readonly Testimonial[] }) {
  if (!items.length) return null
  return <ul className="mt-12 columns-1 gap-10 md:columns-2">
    {items.map(item => <li key={item.id} className="mb-10 break-inside-avoid">
      {item.type === 'media' ? <MediaPiece item={item.media} /> : (
        <figure className="border-y hairline py-8">
          <blockquote className="text-lead text-fg">“{item.quote}”</blockquote>
          <figcaption className="mt-5 text-body text-accent">{item.name}</figcaption>
        </figure>
      )}
      {item.type === 'media' && item.name ? <p className="mt-4 text-body text-fg-muted">{item.name}</p> : null}
    </li>)}
  </ul>
}
