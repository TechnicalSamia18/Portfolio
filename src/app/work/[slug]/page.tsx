import type { Metadata } from 'next'
import Link from 'next/link'
import Gallery from '@/components/Gallery'
import { Im, RepoLinks, StatusBadge } from '@/components/ui'
import { STATUS, TOPICS, projectById, projects } from '@/lib/content'

export const dynamicParams = false
export const generateStaticParams = () => projects.map((p) => ({ slug: p.id }))
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projectById(params.slug)
  return { title: p?.t ?? 'Project', description: p?.sum }
}

const H = ({ children }: { children: React.ReactNode }) => <h2 className="text-[28px]">{children}</h2>
const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-12"><H>{title}</H><div className="mt-3 max-w-[62ch]">{children}</div></section>
)
const Dt = ({ children }: { children: React.ReactNode }) => <dt className="mt-3 text-[13px] font-extrabold uppercase tracking-wider text-mauve first:mt-0">{children}</dt>

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const i = projects.findIndex((x) => x.id === params.slug)
  const p = projects[i], next = projects[(i + 1) % projects.length]
  const reflection = p.reflect || (p.st === 'wip' ? 'This is still taking shape. More details will be added as the build progresses.' : 'A detailed retrospective will be added once this project has been revisited.')
  const hasLinks = !!p.r?.length || !!p.demo
  return (
    <article className="pt-10">
      <nav aria-label="Breadcrumb" className="text-[15px] font-bold text-mute">
        <Link href="/work/" className="hover:text-plum">Work</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-plum">{p.t}</span>
      </nav>
      <header className="mt-4">
        <p className="hand">a closer look at the build</p>
        <h1 className="text-[clamp(30px,5vw,44px)]">{p.t}</h1>
        <p className="mt-3 max-w-[56ch] text-mute">{p.sum}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2"><StatusBadge st={p.st} /><span className="tag mb-2">{TOPICS[p.topic] ?? p.topic}</span></div>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{p.stack.split(',').map((x) => <li key={x} className="rounded-[10px] border-2 border-bd bg-surf px-3 text-[14px] font-extrabold">{x.trim()}</li>)}</ul>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_280px]">
        <div>
          {p.img && <div className="pol mb-2 max-w-[640px] [&_.im]:aspect-video" style={{ ['--r' as string]: '-0.6deg' } as React.CSSProperties}><Im item={p} size={70} /></div>}
          <Block title="The problem"><p>{p.prob || p.sum}</p></Block>
          {!!p.build?.length && <Block title="What I built"><ul className="list-disc space-y-1 pl-5 text-mute">{p.build.map((b) => <li key={b}>{b}</li>)}</ul></Block>}
          {p.tricky && <Block title="The tricky part"><p>{p.tricky}</p></Block>}
          <Block title="The result so far"><p>{p.res || p.sum}</p></Block>
          {!!p.gallery?.length && <section className="mt-12"><H>From the project</H><Gallery className="mt-5" shots={p.gallery.map((g) => ({ img: g.img, cap: g.alt }))} /></section>}
          <Block title="What comes next"><p>{reflection}</p></Block>
          {hasLinks && (
            <Block title="Explore the project">
              <p className="mb-3 text-mute">The source tells another part of the story. Some projects are made up of more than one repository.</p>
              <div className="flex flex-wrap gap-3">
                {p.r?.map((l) => <a key={l.url} className="btn btn-alt" href={l.url} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}
                {p.demo && <a className="btn btn-alt" href={p.demo} target="_blank" rel="noopener noreferrer">View demo ↗</a>}
              </div>
            </Block>
          )}
          <Link href={`/work/${next.id}/`} className="mt-12 block rounded-[6px_22px_6px_22px] border-2 border-bd bg-surf p-5 no-underline shadow-[0_5px_0_var(--lilac)] transition hover:-translate-y-0.5">
            <span className="text-sm font-extrabold text-mauve">Next project →</span><strong className="block font-disp text-xl">{next.t}</strong>
          </Link>
        </div>

        <aside aria-label="Project details" className="h-fit rounded-[18px] border-2 border-bd bg-surf p-5 shadow-[0_5px_0_var(--lilac)] lg:sticky lg:top-28">
          <h2 className="text-xl">At a glance ✳</h2>
          <dl className="mt-3 text-[15px]">
            <Dt>Area</Dt><dd>{TOPICS[p.topic] ?? p.topic}</dd>
            {p.context && <><Dt>Context</Dt><dd>{p.context}</dd></>}
            {p.team && <><Dt>Team</Dt><dd>{p.team}</dd></>}
            {p.role && <><Dt>My role</Dt><dd>{p.role}</dd></>}
            {p.date && <><Dt>Date</Dt><dd>{p.date}</dd></>}
            {p.timeline && <><Dt>Timeline</Dt><dd>{p.timeline}</dd></>}
            <Dt>Status</Dt><dd>{STATUS[p.st]}</dd>
            <Dt>Built with</Dt><dd>{p.stack || 'Details coming soon'}</dd>
            {!!p.r?.length && <><Dt>Code</Dt><dd><RepoLinks p={p} /></dd></>}
          </dl>
        </aside>
      </div>
    </article>
  )
}
