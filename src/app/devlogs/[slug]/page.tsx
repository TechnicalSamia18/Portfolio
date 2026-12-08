import type { Metadata } from 'next'
import Link from 'next/link'
import DevlogPlayer from '@/components/DevlogPlayer'
import { TOPICS, devlogs, embedUrl, projectById } from '@/lib/content'

export const dynamicParams = false
// Next needs at least one address to build; with no devlogs yet, a single placeholder page is generated.
export const generateStaticParams = () => (devlogs.length ? devlogs.map((d) => ({ slug: d.id })) : [{ slug: 'coming-soon' }])
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = devlogs.find((x) => x.id === params.slug)
  return { title: d?.t ?? 'Devlog', description: d?.sum }
}

export default function DevlogPage({ params }: { params: { slug: string } }) {
  const i = devlogs.findIndex((x) => x.id === params.slug)
  if (i < 0) {
    return (
      <section className="pt-16 text-center">
        <h1 className="text-4xl">Build diaries are coming soon</h1>
        <p className="mx-auto mt-3 max-w-[44ch] text-mute">Short videos about how each project was built will appear here.</p>
        <p className="mt-6"><Link href="/work/" className="btn">See the work</Link></p>
      </section>
    )
  }
  const d = devlogs[i], next = devlogs[(i + 1) % devlogs.length]
  const p = projectById(d.proj)
  const embed = embedUrl(d.video)
  return (
    <article className="pt-10">
      <nav aria-label="Breadcrumb" className="text-[15px] font-bold text-mute">
        <Link href="/devlogs/" className="hover:text-plum">Devlogs</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-plum">{d.t}</span>
      </nav>
      <p className="hand mt-4">notes from the workbench</p>
      <h1 className="text-[clamp(30px,5vw,44px)]">{d.t}</h1>
      <p className="mt-3 max-w-[56ch] text-mute">{d.sum}</p>
      <p className="mb-7 mt-2"><span className="tag">{TOPICS[d.topic] ?? d.topic} · Build diary</span></p>
      <DevlogPlayer item={{ ...d, c: p?.c }} embed={embed} chapters={d.chapters} />
      <section className="mt-10 max-w-[62ch]">
        <h2 className="text-[28px]">The idea</h2><p className="mt-2">{d.sum}</p>
        {p && (
          <>
            <h2 className="mt-8 text-[28px]">The project behind it</h2>
            <p className="mt-2">{p.prob || p.sum}</p>
            {!!p.build?.length && <ul className="mt-2 list-disc space-y-1 pl-5 text-mute">{p.build.slice(0, 3).map((b) => <li key={b}>{b}</li>)}</ul>}
            <p className="mt-3"><Link href={`/work/${p.id}/`} className="border-b-[3px] border-coral font-extrabold">Explore {p.t} ↗</Link></p>
          </>
        )}
      </section>
      <Link href={`/devlogs/${next.id}/`} className="mt-12 block max-w-[62ch] rounded-[6px_22px_6px_22px] border-2 border-bd bg-surf p-5 no-underline shadow-[0_5px_0_var(--lilac)] transition hover:-translate-y-0.5">
        <span className="text-sm font-extrabold text-mauve">Next build diary →</span><strong className="block font-disp text-xl">{next.t}</strong>
      </Link>
    </article>
  )
}
