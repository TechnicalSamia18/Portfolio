'use client'
import { useState, type CSSProperties } from 'react'
import type { Book } from '@/lib/content'

export default function Bookshelf({ books }: { books: Book[] }) {
  const [i, setI] = useState(0)
  const b = books[i]
  return (
    <>
      <div role="group" aria-label="Books" className="mt-6 flex min-h-[230px] items-end gap-1.5 overflow-x-auto overflow-y-hidden border-b-[12px] border-peach px-[18px] pt-[30px]">
        {books.map((bk, n) => (
          <button key={bk.id} type="button" className="spine" aria-pressed={n === i} onClick={() => setI(n)}
            style={{ ['--c' as string]: bk.c ?? '#DCC7E0', ['--h' as string]: `${bk.h ?? 150}px` } as CSSProperties}>{bk.t.slice(0, 26)}</button>
        ))}
        {[150, 120, 160].map((h) => <span key={h} aria-hidden="true" className="w-[46px] flex-none rounded-t-md border-2 border-b-0 border-dashed border-bd opacity-40" style={{ height: h }} />)}
      </div>
      {b && (
        <div aria-live="polite" className="mt-5 grid grid-cols-[auto_1fr] items-center gap-[18px] rounded-[18px] border-2 border-bd bg-surf px-5 py-4 shadow-[0_5px_0_var(--lilac)]">
          {b.img
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={b.img} alt={`Cover of ${b.t}`} className="h-24 w-[70px] rounded-md border-2 border-bd object-cover" />
            : <svg className="h-[70px] w-[70px]" style={{ filter: 'var(--m-shadow)' }} aria-hidden="true"><use href="#book" /></svg>}
          <div>
            <h3 className="text-xl">{b.t}</h3>
            <span className="tag my-1">{b.s}</span>
            {b.a && <p className="font-extrabold text-mute">{b.a}</p>}
            {b.n && <p className="text-mute">{b.n}</p>}
          </div>
        </div>
      )}
    </>
  )
}
