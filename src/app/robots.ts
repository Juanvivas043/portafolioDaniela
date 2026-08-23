import type { MetadataRoute } from 'next'

import { site } from '@/content/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // `/api/contacto` solo acepta POST del formulario: indexarlo no aporta.
      disallow: '/api/',
    },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
