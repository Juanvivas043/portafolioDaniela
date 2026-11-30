import { VideoPlayer } from '@/components/ui/VideoPlayer'
import Image from 'next/image'
import { imageUrl } from '@/lib/images'
import type { MediaItem } from '@/types'

export function MediaPiece({ item }: { item: MediaItem }) {
  return (
    <figure className="mx-auto w-full" style={{ maxWidth: item.width }}>
      {item.type === 'image' ? (
        <Image src={imageUrl(item.src)} alt={item.alt} width={item.width} height={item.height}
          unoptimized={item.preserveOriginal}
          sizes={`(max-width: ${item.width}px) 100vw, ${item.width}px`} className="h-auto w-full" style={item.preserveOriginal ? { clipPath: "inset(2px)" } : undefined} />
      ) : (
        <VideoPlayer src={item.src} title={item.title} width={item.width} height={item.height}
          poster={item.poster} captions={item.captions} />
      )}
      {item.caption ? <figcaption className="mt-3 text-body text-fg-muted">{item.caption}</figcaption> : null}
    </figure>
  )
}

export function MediaGallery({ items, layout = 'grid' }: { items: readonly MediaItem[]; layout?: 'grid' | 'collage' }) {
  if (!items.length) return null
  if (layout === 'collage') return (
    <div className="advisory-collage mt-16" aria-label="Antes y después de asesorías de imagen">
      {items.map((item, index) => (
        <div key={item.id} className="advisory-collage-piece" style={{ maxWidth: item.width }}>
          <MediaPiece item={item} />
          <span aria-hidden className="eyebrow mt-3 block text-fg-faint">{String(index + 1).padStart(2, '0')} / Antes y después</span>
        </div>
      ))}
    </div>
  )
  return (
    <div className="mt-16 grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:gap-12">
      {items.map(item => (
        <div key={item.id} className={item.wide ? 'md:col-span-2' : ''}>
          <MediaPiece item={item} />
        </div>
      ))}
    </div>
  )
}
