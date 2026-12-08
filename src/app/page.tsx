import Link from 'next/link'
import type { CSSProperties } from 'react'
import Mascot from '@/components/Mascot'
import Reveal from '@/components/Reveal'
import { Im, ProjectPolaroid, SectionHead, StickyNote, Tags } from '@/components/ui'
import { STATUS, TOPICS, NOTE_EMOJI, community, devlogs, featured, notes, site, skills, projectById } from '@/lib/content'

const rot = (deg: number) => ({ ['--r' as string]: `${deg}deg` }) as CSSProperties

const STEPS = [
  ['Sketch it', 'Pencil and paper first. If I can’t draw it, I can’t build it.'],
  ['Break it', 'Take the big idea apart into small pieces I can actually finish.'],
  ['Build it', 'Make the smallest working version, then grow it piece by piece.'],
  ['Test it', 'Try to make it fail, fix what breaks, and check it works for someone who isn’t me.'],
]

export default function Home() {
  const hero = featured[0]
  return (
    <>
      {/* Hero */}
      <section className="relative grid items-center gap-9 pt-11 md:grid-cols-[1.1fr_.9fr]">
        <Mascot name="ghost" say="Boo! Just kidding. Welcome in!" className="top-1 right-2 rotate-[8deg]" />
        <div className="relative">
          <p className="hand">Samia Rehman · Software Engineer</p>
          <h1 className="mt-1 text-[clamp(32px,4vw,46px)]">{site.h1}</h1>
          <p className="mb-6 mt-3.5 max-w-[46ch] text-mute">{site.sub}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/work/" className="btn">See my work</Link>
            <a href="/resume.pdf" download className="btn btn-alt">↓ Download résumé</a>
          </div>
        </div>
        {hero && (
          <Link href={`/work/${hero.id}/`} className="pol [&_.im]:aspect-video" style={rot(-2)}>
            <Im item={hero} size={60} badge="Featured" />
            <div className="cap">{hero.t}<small>{TOPICS[hero.topic]} · {STATUS[hero.st]}</small></div>
          </Link>
        )}
      </section>

      {/* Featured work */}
      <section className="mt-20">
        <Reveal><SectionHead hand="proof, not promises" title="Featured work" /></Reveal>
        <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.slice(1, 4).map((p, i) => <ProjectPolaroid key={p.id} p={p} tilt={[-2, 1.5, -0.8][i]} />)}
        </div>
        <div className="mt-6 flex justify-end"><Link href="/work/" className="btn btn-alt">All work ›</Link></div>
      </section>

      {/* Areas of expertise */}
      <section className="mt-20">
        <Reveal><SectionHead hand="where I’m strongest" title="Areas of expertise" /></Reveal>
        <div className="mt-4 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          <StickyNote i={0} href="/work/?topic=vision" title="Computer vision">Hand-tracking interfaces built with OpenCV and MediaPipe.</StickyNote>
          <StickyNote i={1} href="/work/?topic=security" title="Security">An OWASP-based vulnerability scanner and identity and access management work.</StickyNote>
          <StickyNote i={2} href="/work/?topic=low" title="Systems programming">Assembly, cryptography and low-level tools.</StickyNote>
          <StickyNote i={3} href="/work/?topic=web" title="Full-stack web">Databases, authentication and responsive portals.</StickyNote>
        </div>
      </section>

      {/* Skills */}
      <section className="mt-20">
        <Reveal><SectionHead hand="tools in the bag" title="Skills snapshot" /></Reveal>
        {skills.map((g) => (
          <div key={g.id}><h3 className="mb-1 mt-5 text-[19px]">{g.g}</h3><Tags items={g.items} /></div>
        ))}
      </section>

      {/* Latest */}
      <section className="mt-20">
        <Reveal><SectionHead hand="fresh from the desk" title="Latest" /></Reveal>
        <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {devlogs.slice(0, 2).map((d, i) => {
            const p = projectById(d.proj)
            return (
              <Link key={d.id} href={`/devlogs/${d.id}/`} className="pol" style={rot(i ? 1.5 : -2)}>
                <Im item={{ ...d, c: p?.c }} />
                <div className="cap">{d.t}<small>Devlog · {TOPICS[d.topic]}</small></div>
              </Link>
            )
          })}
          {notes.slice(0, devlogs.length ? 1 : 3).map((n, i) => (
            <Link key={n.id} href={`/notes/${n.id}/`} className="pol" style={rot([-0.8, 1.5, -2][i % 3])}>
              <Im item={{ e: NOTE_EMOJI[n.c], c: 'b', img: n.img }} />
              <div className="cap">{n.t}<small>Note{n.m ? ` · ${n.m} read` : ''}</small></div>
            </Link>
          ))}
        </div>
      </section>

      {/* How a project gets made: a real sequence, so the numbers earn their place */}
      <section className="mt-20">
        <Reveal><SectionHead hand="my little routine" title="How a project gets made" /></Reveal>
        <ol className="mt-8 grid list-none gap-x-5 gap-y-7 p-0 sm:grid-cols-2 lg:grid-cols-4" style={{ counterReset: 's' }}>
          {STEPS.map(([t, d], i) => (
            <li key={t} className="relative rounded-[18px] border-2 border-bd bg-blush p-4 pt-[22px]">
              <span className="absolute -top-4 left-3.5 grid h-8 w-8 place-items-center rounded-full border-2 border-bd bg-butter font-disp text-base font-extrabold" aria-hidden="true">{i + 1}</span>
              <b className="mb-0.5 block font-disp text-lg">{t}</b>
              <span className="text-[14.5px] text-mute">{d}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Off-screen */}
      <section className="mt-20">
        <Reveal><SectionHead hand="away from the keyboard" title="Off-screen" /></Reveal>
        <div className="mt-4"><Tags items={community.map((c) => c.t)} /></div>
      </section>

      {/* Off-duty teaser */}
      <section className="mt-20">
        <Reveal><SectionHead hand="when the laptop is closed" title="Off-duty adventures" /></Reveal>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {([['dumpling', 'The kitchen', 'Pasta, snacks and chai: what I cook best.', 'See what’s cooking'],
            ['book', 'The bookshelf', 'What I’m reading now, and the shelf as it grows.', 'Browse the shelf'],
            ['cloud', 'Passport stamps', 'Hills, lakes and trails I have visited, plus the dream list.', 'See the stamps']] as const).map(([m, t, d, go]) => (
            <Link key={t} href="/off-duty/" className="block rounded-[22px_6px_22px_6px] border-2 border-bd bg-surf p-5 no-underline shadow-[0_6px_0_var(--lilac)] transition hover:-translate-y-1 hover:-translate-x-0.5 hover:shadow-[0_10px_0_var(--lilac)]">
              <svg className="mb-1 h-14 w-14" style={{ filter: 'var(--m-shadow)' }} aria-hidden="true"><use href={`#${m}`} /></svg>
              <h3 className="mb-1 mt-1.5 text-[21px]">{t}</h3>
              <p className="mb-3 text-[15px] text-mute">{d}</p>
              <span className="border-b-[3px] border-coral font-extrabold">{go}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact strip */}
      <section className="mt-24">
        <div className="relative grid items-center gap-6 rounded-[26px] border-2 border-bd bg-lilac p-7 shadow-[0_6px_0_var(--bd)] md:grid-cols-2">
          <Mascot name="cat" say="Psst. Say hello, I won’t bite." className="-top-[60px] right-12" />
          <div>
            <p className="hand">let’s work together</p>
            <h2 className="mb-1.5 text-[26px]">Say hello</h2>
            <p>Roles, projects, collaborations or just a chat. I read everything.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link href="/contact/" className="btn">Send a message</Link>
            <a href={`mailto:${site.email}`} className="btn btn-alt">Email me</a>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Person', name: 'Samia Rehman', jobTitle: 'Software Engineer',
        email: site.email, sameAs: [site.github, site.linkedin], url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://samiarehman.dev',
      }) }} />
    </>
  )
}
