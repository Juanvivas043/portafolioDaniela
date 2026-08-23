import type { MetadataRoute } from 'next'

import { projects } from '@/content/projects'
import { site } from '@/content/site'

/**
 * El sitio es una home larga mas seis fichas de proyecto: no hay nada
 * dinamico que descubrir, asi que el mapa se genera en build.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projects.map((project) => ({
      url: `${site.url}/proyectos/${project.slug}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: project.featured ? 0.8 : 0.6,
    })),
  ]
}
