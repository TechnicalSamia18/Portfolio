'use client'
import { useState } from 'react'
import { Im } from './ui'

const toSeconds = (at: string) => at.split(':').map(Number).reduce((v, n) => v * 60 + n, 0)

// The video loads only when the visitor asks (privacy and speed). Chapter buttons jump to a time.
export default function DevlogPlayer({ item, embed, chapters }: { item: { img?: string; e?: string; c?: string }; embed: string | null; chapters?: { at: string; label: string }[] }) {
  const [src, setSrc] = useState<string | null>(null)
  const load = (secs = 0) => {
    if (!embed) return
    const vimeo = embed.includes('vimeo.com')
    setSrc(vimeo ? `${embed}?autoplay=1${secs ? `#t=${secs}s` : ''}` : `${embed}${embed.includes('?') ? '&' : '?'}autoplay=1${secs ? `&start=${secs}` : ''}`)
  }
  if (!embed) {
    return (
      <div className="pol max-w-[640px] [&_.im]:aspect-video" style={{ ['--r' as string]: '0deg' } as React.CSSProperties}>
        <Im item={item} size={56} />
        <div className="cap">Video coming soon<small>A video episode may be added later.</small></div>
      </div>
    )
  }
  return (
    <div>
      <div className="pol max-w-[640px]" style={{ ['--r' as string]: '0deg' } as React.CSSProperties}>
        {src ? (
          <iframe src={src} title="Devlog video player" className="aspect-video w-full rounded" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <div className="relative [&_.im]:aspect-video">
            <Im item={item} size={56} />
            <button type="button" onClick={() => load()} aria-label="Play the devlog video"
              className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-bd bg-coral shadow-sticker">
              <span className="ml-1 border-y-[11px] border-l-[18px] border-y-transparent border-l-plum" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 text-sm font-bold text-mute">Video loads only when you choose to play it.</p>
      {!!chapters?.length && (
        <nav aria-label="Video chapters" className="mt-5">
          <strong className="font-disp text-lg">Chapters</strong>
          <ol className="mt-2 flex list-none flex-wrap gap-2 p-0">
            {chapters.map((c) => <li key={c.at + c.label}><button type="button" className="chip" onClick={() => load(toSeconds(c.at))}>{c.at} · {c.label}</button></li>)}
          </ol>
        </nav>
      )}
    </div>
  )
}
