import Link from 'next/link'
import { devlogs, site } from '@/lib/content'

const LINKS: [string, string][] = [
  ['/', 'Home'], ['/work/', 'Work'], ...(devlogs.length ? ([['/devlogs/', 'Devlogs']] as [string, string][]) : []), ['/notes/', 'Notes'], ['/about/', 'About'], ['/resume/', 'Résumé'], ['/off-duty/', 'Off-duty'], ['/colophon/', 'How this was designed'],
]
export default function Footer() {
  return (
    <footer className="mx-auto max-w-page px-5 pb-10 pt-14">
      <div className="flex flex-wrap items-start justify-between gap-6 border-t-2 border-bd pt-8">
        <div>
          <Link href="/" className="font-disp text-xl font-extrabold no-underline">Samia Rehman <span className="text-coral" aria-hidden="true">✿</span></Link>
          <p className="mt-1 font-hand text-[22px] font-semibold text-mauve">Curious by nature. Building by design.</p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 font-extrabold">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="border-b-2 border-coral">GitHub ↗</a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="border-b-2 border-coral">LinkedIn ↗</a>
          <a href={`mailto:${site.email}`} className="border-b-2 border-coral">Email ↗</a>
        </div>
      </div>
      <nav aria-label="Footer" className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-[15px] font-bold text-mute">
        {LINKS.map(([href, label], i) => (
          <span key={href}>{i > 0 && <span aria-hidden="true">· </span>}<Link href={href} className="hover:text-plum">{label}</Link></span>
        ))}
        <span><span aria-hidden="true">· </span><a href="/rss.xml" className="hover:text-plum">RSS</a></span>
      </nav>
    </footer>
  )
}
