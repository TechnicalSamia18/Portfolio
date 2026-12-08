import type { Metadata } from 'next'
import Link from 'next/link'
import Mascot from '@/components/Mascot'
import { Im, PageHead } from '@/components/ui'
import { TOPICS, devlogs, projectById } from '@/lib/content'

export const metadata: Metadata = { title: 'Devlogs', description: 'Short build diaries: the ideas, the bugs and the fixes behind each project.' }

export default function DevlogsPage() {
  return (
    <div className="relative">
      <Mascot name="ghost" say="Popcorn not included." className="right-0 top-10 rotate-6" />
      <PageHead hand="the whole shelf" title="Devlogs">Short build diaries: the ideas, the bugs and the fixes.</PageHead>
      {devlogs.length === 0 && <p className="mt-8 rounded-2xl border-2 border-dashed border-mauve p-6 text-center text-mute">Build diaries are coming soon.</p>}
      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {devlogs.map((d, i) => (
          <Link key={d.id} href={`/devlogs/${d.id}/`} className="pol" style={{ ['--r' as string]: `${[-2, 1.5, -0.8][i % 3]}deg` } as React.CSSProperties}>
            <Im item={{ ...d, c: projectById(d.proj)?.c }} />
            <div className="cap">{d.t}<small>Devlog · {TOPICS[d.topic]}</small></div>
          </Link>
        ))}
      </div>
    </div>
  )
}
