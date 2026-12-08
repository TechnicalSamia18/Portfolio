'use client'
import { useState } from 'react'
import Link from 'next/link'
import { NOTE_EMOJI, NOTE_KINDS, type Note } from '@/lib/content'

export default function NotesBrowser({ notes }: { notes: Note[] }) {
  const [kind, setKind] = useState('all')
  const list = notes.filter((n) => kind === 'all' || n.c === kind)
  return (
    <>
      <div role="group" aria-label="Filter notes" className="mt-6 flex flex-wrap gap-2">
        {['all', ...Object.keys(NOTE_KINDS)].map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>{k === 'all' ? 'All' : NOTE_KINDS[k]}</button>
        ))}
      </div>
      <p className="mt-3 text-sm text-mute" aria-live="polite">Showing {list.length} of {notes.length} notes</p>
      <div className="mt-2">
        {list.map((n) => (
          <Link key={n.id} href={`/notes/${n.id}/`} className="my-3.5 grid grid-cols-1 items-center gap-4 rounded-[6px_22px_6px_22px] border-2 border-bd bg-surf px-[18px] py-4 no-underline shadow-[0_5px_0_var(--lilac)] transition hover:-translate-x-0.5 hover:-translate-y-[3px] hover:shadow-[0_8px_0_var(--lilac)] sm:grid-cols-[72px_1fr]">
            <span className="text-center text-4xl" aria-hidden="true">{NOTE_EMOJI[n.c]}</span>
            <span>
              <span className="block font-disp text-[19px] font-extrabold leading-tight">{n.t} <span className="tag ml-1 align-middle">{NOTE_KINDS[n.c]}{n.m ? ` · ${n.m}` : ''}</span></span>
              <span className="mt-0.5 block text-[15px] text-mute">{n.s}</span>
            </span>
          </Link>
        ))}
      </div>
    </>
  )
}
