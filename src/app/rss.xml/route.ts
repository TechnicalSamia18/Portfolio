import { SITE_URL, devlogs, notes } from '@/lib/content'

export const dynamic = 'force-static'
const xml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]!))

export function GET() {
  const items = [
    ...notes.map((n) => ({ title: n.t, description: n.s, url: `${SITE_URL}/notes/${n.id}/` })),
    ...devlogs.map((d) => ({ title: d.t, description: d.sum, url: `${SITE_URL}/devlogs/${d.id}/` })),
  ]
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Samia Rehman: Notes &amp; Devlogs</title><link>${xml(SITE_URL)}</link><description>Thoughts from Samia's workbench.</description>${items
    .map((i) => `<item><title>${xml(i.title)}</title><description>${xml(i.description)}</description><link>${xml(i.url)}</link><guid>${xml(i.url)}</guid></item>`).join('')}</channel></rss>`
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
