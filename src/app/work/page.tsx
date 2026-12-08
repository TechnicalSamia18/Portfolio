import type { Metadata } from 'next'
import WorkBrowser from '@/components/WorkBrowser'
import Mascot from '@/components/Mascot'
import { PageHead } from '@/components/ui'
import { projects } from '@/lib/content'

export const metadata: Metadata = { title: 'Work', description: 'Software projects in computer vision, security, systems programming and full-stack web, with code links.' }

export default function WorkPage() {
  return (
    <div className="relative">
      <Mascot name="star" say="Pick one and dive in!" className="right-0 top-10 -rotate-6" />
      <PageHead hand="things I’ve built" title="Work">Every project has its own page: tap any card for a closer look at the build. Projects link to their code when it is public.</PageHead>
      <WorkBrowser projects={projects} />
    </div>
  )
}
