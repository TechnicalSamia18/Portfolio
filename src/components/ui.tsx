import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { STATUS, TOPICS, gradientClass, type Project } from '@/lib/content'

const rot = (deg: number) => ({ ['--r' as string]: `${deg}deg` }) as CSSProperties

export function PageHead({ hand, title, children }: { hand: string; title: string; children?: ReactNode }) {
  return (
    <header className="pt-11">
      <p className="hand">{hand}</p>
      <h1 className="text-[clamp(30px,5vw,44px)]">{title}</h1>
      {children && <div className="mt-3 max-w-[56ch] text-mute">{children}</div>}
    </header>
  )
}

export function SectionHead({ hand, title, className = '' }: { hand?: string; title: string; className?: string }) {
  return (
    <div className={className}>
      {hand && <p className="hand">{hand}</p>}
      <h2 className="text-[30px]">{title}</h2>
    </div>
  )
}

export function StatusBadge({ st }: { st: Project['st'] }) {
  return <span className={`done ${st === 'done' ? '' : 'done-wip'}`}>{st === 'done' ? 'Finished ✓' : STATUS[st]}</span>
}

// The picture area of a polaroid: a photo when there is one, otherwise a soft gradient with an emoji.
export function Im({ item, size = 44, badge }: { item: { img?: string; e?: string; c?: string }; size?: number; badge?: string }) {
  return (
    <div className={`im ${gradientClass(item.c)}`} style={item.img ? { backgroundImage: `url(${item.img})` } : undefined}>
      {!item.img && <span style={{ fontSize: size }} aria-hidden="true">{item.e ?? '✨'}</span>}
      {badge && <span className="absolute bottom-2 right-2 rounded-full bg-ink px-2 text-xs font-extrabold text-[#FFF6F1]">{badge}</span>}
    </div>
  )
}

export function ProjectPolaroid({ p, tilt = -1.5 }: { p: Project; tilt?: number }) {
  return (
    <Link href={`/work/${p.id}/`} className="pol" style={rot(tilt)}>
      <Im item={p} />
      <div className="cap">{p.t}<small>{TOPICS[p.topic]} · {STATUS[p.st]}</small><span className="mt-1.5 block font-body text-[13px] font-extrabold text-mauve">A closer look at the build →</span></div>
    </Link>
  )
}

export function RepoLinks({ p, empty = 'Coming soon' }: { p: Project; empty?: string }) {
  if (!p.r?.length) return <span className="hint">{empty}</span>
  return (
    <>
      {p.r.map(({ label, url }, i) => (
        <span key={url}>{i > 0 && ' · '}<a href={url} target="_blank" rel="noopener noreferrer" className="border-b-[3px] border-coral font-extrabold">{label} ↗</a></span>
      ))}
    </>
  )
}

export function ProjectStamp({ p }: { p: Project }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-mauve bg-surf p-4 pb-3.5">
      <StatusBadge st={p.st} />
      <h3 className="mb-1 text-[19px]"><Link href={`/work/${p.id}/`} className="no-underline hover:text-mauve">{p.t}</Link></h3>
      <p className="mb-2 text-[14.5px] text-mute">{p.sum}</p>
      <p className="text-[13px] font-extrabold text-mauve">{p.stack}</p>
      <p className="mt-2 text-sm"><RepoLinks p={p} />{p.demo && <> · <a href={p.demo} target="_blank" rel="noopener noreferrer" className="border-b-[3px] border-coral font-extrabold">Demo ↗</a></>}</p>
      <Link href={`/work/${p.id}/`} className="mt-3 inline-block border-b-[3px] border-coral font-extrabold no-underline">A closer look at the build →</Link>
    </div>
  )
}

const TONES = ['bg-butter', 'bg-mint', 'bg-blush', 'bg-lilac']
export function StickyNote({ href, title, children, i }: { href: string; title: string; children: ReactNode; i: number }) {
  return (
    <Link href={href} className={`stick ${TONES[i % 4]}`} style={rot([-1.5, 1, -0.5, 1.2][i % 4])}>
      <b>{title}</b>{children}
    </Link>
  )
}

export function Tags({ items }: { items: string[] }) {
  const tone = ['bg-butter', 'bg-mint', 'bg-blush']
  return (
    <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
      {items.map((t, i) => (
        <li key={t + i} className={`rounded-[10px] border-2 border-bd px-3 text-[15px] font-extrabold ${tone[i % 3]}`} style={{ transform: `rotate(${i % 2 ? 1.5 : -2}deg)` }}>{t}</li>
      ))}
    </ul>
  )
}
