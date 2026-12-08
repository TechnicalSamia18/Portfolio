'use client'
import { Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ProjectPolaroid, ProjectStamp } from './ui'
import { TOPICS, type Project } from '@/lib/content'

const STATUSES: Record<string, string> = { all: 'Any status', done: 'Finished', wip: 'In progress' }

function Inner({ projects }: { projects: Project[] }) {
  const sp = useSearchParams()
  const router = useRouter()
  const topic = sp.get('topic') ?? 'all'
  const status = sp.get('status') ?? 'all'
  const set = (key: string, value: string) => {
    const q = new URLSearchParams(sp.toString())
    if (value === 'all') q.delete(key); else q.set(key, value)
    const s = q.toString()
    router.replace(`/work/${s ? `?${s}` : ''}`, { scroll: false })
  }
  const topics = ['all', ...Object.keys(TOPICS).filter((k) => projects.some((p) => p.topic === k))]
  // Projects with a picture come first as picture cards; the rest follow as plain cards.
  const list = projects.filter((p) => (topic === 'all' || p.topic === topic) && (status === 'all' || p.st === status)).sort((a, b) => Number(!!b.img) - Number(!!a.img))

  return (
    <>
      <div role="group" aria-label="Filter by topic" className="mb-2 mt-6 flex flex-wrap gap-2">
        {topics.map((k) => <button key={k} type="button" className="chip" aria-pressed={topic === k} onClick={() => set('topic', k)}>{k === 'all' ? 'All' : TOPICS[k]}</button>)}
      </div>
      <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
        {Object.entries(STATUSES).map(([k, l]) => <button key={k} type="button" className="chip" aria-pressed={status === k} onClick={() => set('status', k)}>{l}</button>)}
      </div>
      <p className="mt-3 text-sm text-mute" aria-live="polite">Showing {list.length} of {projects.length} projects</p>
      {list.length === 0 ? (
        <div className="mt-4 rounded-2xl border-2 border-dashed border-mauve p-5 text-center text-mute">
          No projects match yet. <button type="button" className="btn btn-alt ml-2" onClick={() => router.replace('/work/', { scroll: false })}>Show all projects</button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => p.img ? <ProjectPolaroid key={p.id} p={p} tilt={[-2, 1.5, -0.8][i % 3]} /> : <ProjectStamp key={p.id} p={p} />)}
        </div>
      )}
    </>
  )
}

export default function WorkBrowser({ projects }: { projects: Project[] }) {
  return <Suspense fallback={<p className="mt-6 text-mute">Loading projects…</p>}><Inner projects={projects} /></Suspense>
}
