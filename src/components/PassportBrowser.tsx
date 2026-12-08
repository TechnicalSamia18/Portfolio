'use client'
import { useState, type CSSProperties } from 'react'
import type { Place } from '@/lib/content'

export default function PassportBrowser({ places }: { places: Place[] }) {
  const [f, setF] = useState<'all' | 'been' | 'dream'>('all')
  const list = places.filter((p) => f === 'all' || p.type === f)
  return (
    <>
      <div role="group" aria-label="Filter places" className="mt-5 flex flex-wrap gap-2">
        {([['all', 'All'], ['been', 'Been there'], ['dream', 'Dream list']] as const).map(([k, l]) => (
          <button key={k} type="button" className="chip" aria-pressed={f === k} onClick={() => setF(k)}>{l}</button>
        ))}
      </div>
      <p className="mt-3 text-sm text-mute" aria-live="polite">Showing {list.length} places</p>
      <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-6">
        {list.map((p, n) => (
          <div key={p.id} className={`rounded-[20px] border-[3px] p-4 text-center transition hover:rotate-0 ${p.type === 'dream' ? 'border-dashed bg-surf' : 'border-double bg-surf'} border-mauve`}
            style={{ transform: `rotate(${n % 2 ? 1.5 : -2}deg)` } as CSSProperties}>
            {p.img
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src={p.img} alt={p.t} className="mb-2 h-[110px] w-full rounded-xl object-cover" />
              : <div className="text-4xl leading-none" aria-hidden="true">{p.e}</div>}
            <h3 className="mb-0.5 mt-1.5 text-[19px]">{p.t}</h3>
            <p className="mb-2 text-sm text-mute">{p.line}</p>
            <span className={`done ${p.type === 'dream' ? 'done-wip' : ''}`}>{p.type === 'dream' ? 'Dream ✦' : 'Visited ✓'}</span>
          </div>
        ))}
      </div>
    </>
  )
}
