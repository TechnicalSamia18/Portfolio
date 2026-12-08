import type { Metadata } from 'next'
import Mascot from '@/components/Mascot'
import NotesBrowser from '@/components/NotesBrowser'
import { PageHead } from '@/components/ui'
import { notes } from '@/lib/content'

export const metadata: Metadata = { title: 'Notes', description: 'Why I built things, how they work, and the rabbit holes I fell into.' }

export default function NotesPage() {
  return (
    <div className="relative">
      <Mascot name="book" say="One more chapter. I promise." className="right-0 top-10 rotate-[5deg]" />
      <PageHead hand="for the curious" title="Notes">Three kinds of notes: why I built something, how it works, and whatever rabbit hole I fell into this week.</PageHead>
      <NotesBrowser notes={notes} />
    </div>
  )
}
