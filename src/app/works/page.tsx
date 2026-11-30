import type { Metadata } from 'next'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { ServiceCatalog } from '@/components/sections/ServiceCatalog'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Works',
  description: `Trabajos de asesoría de imagen, creación de contenido y estilismo de ${site.name}.`,
  alternates: { canonical: '/works' },
  openGraph: {
    type: 'website',
    url: `${site.url}/works`,
    title: `Works — ${site.name}`,
    description: `Explora los trabajos de ${site.name}.`,
  },
}

export default function WorksPage() {
  return (
    <>
      <Header />

      <main id="contenido" className="pt-24">
        <ServiceCatalog />
      </main>

      <Footer />
    </>
  )
}
