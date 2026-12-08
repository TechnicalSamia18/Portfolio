'use client'
import { useEffect, useRef, useState } from 'react'

export type Shot = { img: string; cap?: string }

// A grid of photos that opens a larger view with previous, next and close.
export default function Gallery({ shots, className = '' }: { shots: Shot[]; className?: string }) {
  const dlg = useRef<HTMLDialogElement>(null)
  const [i, setI] = useState<number | null>(null)
  const open = (n: number) => { setI(n); dlg.current?.showModal() }
  const step = (d: number) => setI((v) => (v === null ? v : (v + d + shots.length) % shots.length))
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (!dlg.current?.open) return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  })
  const cur = i === null ? null : shots[i]
  return (
    <>
      <div className={`grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-6 ${className}`}>
        {shots.map((s, n) => (
          <button key={s.img + n} type="button" onClick={() => open(n)} aria-label={`Open photo: ${s.cap || `photo ${n + 1}`}`}
            className="pol w-full cursor-zoom-in border-0 p-2.5 text-center" style={{ ['--r' as string]: `${[-2, 1.5, -0.8][n % 3]}deg` } as React.CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.img} alt={s.cap || ''} className="mb-0 h-[170px] w-full rounded object-cover" loading="lazy" />
            {s.cap && <div className="cap">{s.cap}</div>}
          </button>
        ))}
      </div>
      <dialog ref={dlg} aria-label="Photo viewer" onClose={() => setI(null)}
        className="w-[min(92vw,900px)] max-w-none rounded-[20px] border-2 border-bd bg-cream p-5 text-center text-plum shadow-[0_8px_0_var(--bd)] backdrop:bg-black/60">
        {cur && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cur.img} alt={cur.cap || ''} className="mx-auto max-h-[68vh] max-w-full rounded-xl border-2 border-bd" />
            {cur.cap && <p className="mt-2 text-mute">{cur.cap}</p>}
            <div className="mt-3 flex flex-wrap justify-center gap-3">
              <button type="button" className="btn btn-alt" onClick={() => step(-1)}>‹ Previous</button>
              <button type="button" className="btn btn-alt" onClick={() => step(1)}>Next ›</button>
              <button type="button" className="btn" onClick={() => dlg.current?.close()}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
