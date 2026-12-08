import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import CopyEmail from '@/components/CopyEmail'
import Mascot from '@/components/Mascot'
import { PageHead } from '@/components/ui'
import { site } from '@/lib/content'

export const metadata: Metadata = { title: 'Contact', description: 'Get in touch about roles, projects and collaborations.' }

export default function ContactPage() {
  return (
    <div>
      <PageHead hand="write to me" title="Contact">Roles, projects, collaborations or a quick hello. The form goes straight to my inbox.</PageHead>
      <div className="mt-5 flex flex-wrap gap-3">
        <a className="btn btn-alt" href={site.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a className="btn btn-alt" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
      <div className="relative mt-20 grid items-center gap-7 rounded-[26px] border-2 border-bd bg-lilac p-7 shadow-[0_6px_0_var(--bd)] md:grid-cols-2">
        <Mascot name="cat" say="Write soon! I’ll be napping." className="-top-[60px] right-12" />
        <div>
          <p className="hand">or reach me directly</p>
          <h2 className="mb-1.5 text-[26px]">Let’s talk</h2>
          <p className="mb-4"><a href={`mailto:${site.email}`} className="font-extrabold underline">{site.email}</a></p>
          <CopyEmail email={site.email} />
        </div>
        <div className="relative"><ContactForm email={site.email} /></div>
      </div>
    </div>
  )
}
