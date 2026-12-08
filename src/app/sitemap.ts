import type { MetadataRoute } from 'next'
import { SITE_URL, devlogs, notes, projects } from '@/lib/content'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', 'work/', ...(devlogs.length ? ['devlogs/'] : []), 'notes/', 'about/', 'resume/', 'off-duty/', 'contact/', 'colophon/']
  return [
    ...pages.map((p) => `${SITE_URL}/${p}`),
    ...projects.map((p) => `${SITE_URL}/work/${p.id}/`),
    ...devlogs.map((d) => `${SITE_URL}/devlogs/${d.id}/`),
    ...notes.map((n) => `${SITE_URL}/notes/${n.id}/`),
  ].map((url) => ({ url }))
}
