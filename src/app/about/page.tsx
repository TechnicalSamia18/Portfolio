import type { Metadata } from 'next'
import Link from 'next/link'
import { Tags } from '@/components/ui'
import { badges, community, site, timeline } from '@/lib/content'

export const metadata: Metadata = { title: 'About', description: site.bio.slice(0, 155) }

export default function AboutPage() {
  return (
    <div className="pt-11">
      <div className="grid items-start gap-9 md:grid-cols-[240px_1fr]">
        {site.photo
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={site.photo} alt="Samia Rehman" className="h-[200px] w-[200px] rounded-[58%_42%_55%_45%/50%_55%_45%_50%] border-2 border-bd object-cover shadow-[8px_8px_0_var(--blush)]" />
          : <div className="grid h-[200px] w-[200px] place-items-center rounded-[58%_42%_55%_45%/50%_55%_45%_50%] border-2 border-bd bg-lilac font-disp text-[56px] font-extrabold shadow-[8px_8px_0_var(--blush)]" aria-hidden="true">SR</div>}
        <div>
          <p className="hand">about me</p>
          <h1 className="text-[clamp(30px,5vw,44px)]">{site.abt}</h1>
          <p className="mt-3 max-w-[62ch]">{site.bio}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/resume.pdf" download className="btn">↓ Download résumé</a>
            <Link href="/resume/" className="btn btn-alt">Read HTML résumé</Link>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <p className="hand">the story so far</p><h2 className="text-[30px]">My path</h2>
        <ol className="tl mt-6">
          {timeline.map((t) => (
            <li key={t.id}>
              <span className="block font-hand text-[21px] font-semibold text-mauve">{t.when}</span>
              <b className="font-disp text-[19px]">{t.t}</b>
              <p className="mt-0.5 text-[15px] text-mute">{t.p}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20">
        <p className="hand">credentials</p><h2 className="text-[30px]">Beyond code</h2>
        <div className="mt-4">
          <Tags items={[
            ...(site.degree ? [`${site.degree}${site.cgpa ? ` · CGPA ${site.cgpa}` : ''}`] : []),
            ...badges.map((b) => `${b.t}${b.line ? ` · ${b.line}` : ''}`),
          ]} />
        </div>
        {site.langs && <><h3 className="mb-1 mt-6 text-[19px]">Languages</h3><p className="text-mute">{site.langs}</p></>}
      </section>

      <section className="mt-20">
        <p className="hand">away from the keyboard</p><h2 className="text-[30px]">Communities and leadership</h2>
        <div className="mt-4"><Tags items={community.map((c) => c.t)} /></div>
      </section>
    </div>
  )
}
