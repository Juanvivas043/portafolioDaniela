import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Hero } from '@/components/sections/Hero'
import { MarqueeBand } from '@/components/sections/MarqueeBand'
import { Portfolio } from '@/components/sections/Portfolio'
import { Services } from '@/components/sections/Services'
import { Timeline } from '@/components/sections/Timeline'
import { services } from '@/content/services'
import { site } from '@/content/site'
import { socials } from '@/content/socials'

/**
 * Ficha de persona para buscadores.
 *
 * Se construye a partir de `site` y `socials` para que no haya una segunda
 * copia de los datos de contacto que pueda quedar desincronizada.
 */
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${site.url}/#daniela`,
  name: site.name,
  givenName: site.firstName,
  familyName: site.lastName,
  jobTitle: site.role,
  description: site.description,
  url: site.url,
  email: `mailto:${site.email}`,
  telephone: site.phoneHref,
  image: `${site.url}/images/portrait-principal.webp`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.location,
  },
  knowsAbout: services.map((service) => service.title),
  sameAs: socials.map((social) => social.href),
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': site.url,
  },
}

export default function Home() {
  return (
    <>
      <Header />

      {/* El enlace «saltar al contenido» del Header apunta a `#inicio`, que es
          el id de la seccion del hero: este landmark no lo duplica. */}
      <main id="contenido">
        <Hero />
        <MarqueeBand />
        <About />
        <Services />
        <Portfolio />
        <Timeline />
        <Contact />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </>
  )
}
