import type { Metadata } from 'next'
import Link from 'next/link'
import { NOTE_KINDS, notes, projectById, slugify } from '@/lib/content'

export const dynamicParams = false
export const generateStaticParams = () => notes.map((n) => ({ slug: n.id }))
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const n = notes.find((x) => x.id === params.slug)
  return { title: n?.t ?? 'Note', description: n?.s }
}

export default function NotePage({ params }: { params: { slug: string } }) {
  const i = notes.findIndex((x) => x.id === params.slug)
  const n = notes[i], next = notes[(i + 1) % notes.length]
  const project = projectById(n.related)
  return (
    <article className="pt-10">
      <nav aria-label="Breadcrumb" className="text-[15px] font-bold text-mute">
        <Link href="/notes/" className="hover:text-plum">Notes</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-plum">{n.t}</span>
      </nav>
      <p className="hand mt-4">a note from the desk</p>
      <h1 className="text-[clamp(30px,5vw,44px)]">{n.t}</h1>
      <p className="mt-3 max-w-[56ch] text-mute">{n.s}</p>
      <p className="mb-6 mt-2"><span className="tag">{NOTE_KINDS[n.c]}{n.m ? ` · ${n.m} read` : ''}</span></p>

      <div className="max-w-[62ch]">
        {n.img && /* eslint-disable-next-line @next/next/no-img-element */ <img src={n.img} alt={`${n.t} illustration`} className="mb-6 max-w-full rounded-[14px] border-2 border-bd" loading="lazy" />}
        <nav aria-label="On this page" className="mb-8 rounded-2xl border-2 border-bd bg-surf p-4">
          <strong className="font-disp text-lg">In this note</strong>
          <ol className="mt-1 list-decimal pl-5 text-[15px]">
            {n.sections.map((s) => <li key={s.heading}><a href={`#${slugify(s.heading)}`} className="border-b-2 border-coral font-bold">{s.heading}</a></li>)}
          </ol>
        </nav>
        {n.sections.map((s) => (
          <section key={s.heading} id={slugify(s.heading)} className="mb-8 scroll-mt-28">
            <h2 className="text-[26px]">{s.heading}</h2>
            <p className="mt-2">{s.body}</p>
            {s.img && (
              <figure className="my-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt={s.alt || s.heading} className="max-w-full rounded-[14px] border-2 border-bd" loading="lazy" />
                <figcaption className="mt-1 text-sm text-mute">{s.alt || s.heading}</figcaption>
              </figure>
            )}
          </section>
        ))}
        {project && (
          <div className="my-8 rounded-2xl border-2 border-bd bg-mint p-4">
            <strong>See it in practice ✳</strong>
            <p className="mt-1">Explore <Link href={`/work/${project.id}/`} className="border-b-2 border-bd font-extrabold">{project.t}</Link>, the project behind this note.</p>
          </div>
        )}
        {next.id !== n.id && (
          <Link href={`/notes/${next.id}/`} className="mt-10 block rounded-[6px_22px_6px_22px] border-2 border-bd bg-surf p-5 no-underline shadow-[0_5px_0_var(--lilac)] transition hover:-translate-y-0.5">
            <span className="text-sm font-extrabold text-mauve">Read next →</span><strong className="block font-disp text-xl">{next.t}</strong>
          </Link>
        )}
      </div>
    </article>
  )
}
