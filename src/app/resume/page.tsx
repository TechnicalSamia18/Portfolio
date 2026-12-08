import type { Metadata } from 'next'
import Link from 'next/link'
import { featured, site, skills, timeline, TOPICS } from '@/lib/content'

export const metadata: Metadata = { title: 'Résumé', description: 'Readable HTML résumé for Samia Rehman, software engineer.' }

export default function ResumePage() {
  return (
    <div className="pt-11">
      <p className="hand">a quick introduction</p>
      <h1 className="text-[clamp(30px,5vw,44px)]">Résumé</h1>
      <p className="mt-2 text-mute">Samia Rehman · Software Engineer</p>
      <div className="mt-5"><a href="/resume.pdf" download className="btn">↓ Download PDF</a></div>

      <section className="mt-14"><h2 className="text-[28px]">Profile</h2>
        <p className="mt-2 max-w-[66ch]">{site.bio}</p>
        <p className="mt-3 font-bold">
          <a href={`mailto:${site.email}`} className="border-b-2 border-coral">{site.email}</a> · <a href={site.github} target="_blank" rel="noopener noreferrer" className="border-b-2 border-coral">GitHub ↗</a> · <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="border-b-2 border-coral">LinkedIn ↗</a>
        </p>
      </section>

      <section className="mt-12"><h2 className="text-[28px]">Selected projects</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {featured.slice(0, 6).map((p) => (
            <Link key={p.id} href={`/work/${p.id}/`} className="rounded-2xl border-2 border-bd bg-surf p-4 no-underline shadow-[0_4px_0_var(--blush)] transition hover:-translate-y-0.5">
              <span className="tag">{TOPICS[p.topic] ?? p.topic}</span><h3 className="text-lg">{p.t}</h3><p className="text-[15px] text-mute">{p.sum}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12"><h2 className="text-[28px]">Skills</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {skills.map((g) => <div key={g.id}><h3 className="text-lg">{g.g}</h3><p className="text-mute">{g.items.join(' · ')}</p></div>)}
        </div>
      </section>

      <section className="mt-12"><h2 className="text-[28px]">Education &amp; experience</h2>
        <p className="mt-2 text-mute">{site.degree}{site.cgpa ? ` · CGPA ${site.cgpa}` : ''}</p>
        <ol className="tl mt-5">
          {timeline.map((t) => (
            <li key={t.id}><span className="block font-hand text-[21px] font-semibold text-mauve">{t.when}</span><b className="font-disp text-[19px]">{t.t}</b><p className="mt-0.5 text-[15px] text-mute">{t.p}</p></li>
          ))}
        </ol>
      </section>
    </div>
  )
}
