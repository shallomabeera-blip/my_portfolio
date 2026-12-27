import type { MetadataRoute } from 'next'
import { projects } from '@/data/projects'
import { site } from '@/data/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date() },
    ...projects.filter((project) => project.caseStudy).map(({ slug }) => ({ url: `${site.url}/projects/${slug}`, lastModified: new Date() })),
  ]
}
