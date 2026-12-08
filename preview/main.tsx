import '@fontsource/fraunces/latin-600.css'
import '@fontsource/fraunces/latin-800.css'
import '@fontsource/nunito/latin-400.css'
import '@fontsource/nunito/latin-600.css'
import '@fontsource/nunito/latin-800.css'
import '@fontsource/caveat/latin-600.css'
import '@/app/globals.css'
import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { usePathname } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Providers from '@/components/Providers'
import MascotSprite from '@/components/MascotSprite'
import Home from '@/app/page'
import WorkPage from '@/app/work/page'
import CaseStudy from '@/app/work/[slug]/page'
import DevlogsPage from '@/app/devlogs/page'
import DevlogPage from '@/app/devlogs/[slug]/page'
import NotesPage from '@/app/notes/page'
import NotePage from '@/app/notes/[slug]/page'
import AboutPage from '@/app/about/page'
import ResumePage from '@/app/resume/page'
import OffDutyPage from '@/app/off-duty/page'
import ContactPage from '@/app/contact/page'
import ColophonPage from '@/app/colophon/page'
import NotFound from '@/app/not-found'
import { devlogs, notes, projects, site } from '@/lib/content'
import profile from '../public/images/profile.jpeg'

site.photo = profile // the preview carries the photos inside the page
const inlined = import.meta.glob('../public/images/projects/**/*.jpg', { eager: true, query: '?inline', import: 'default' }) as Record<string, string>
const swap = (path?: string) => (path ? inlined['../public' + path] ?? path : path)
for (const p of projects) { p.img = swap(p.img); p.gallery?.forEach((g) => { g.img = swap(g.img) as string }) }

function page(path: string) {
  const [, a, b] = path.split('/')
  if (!a) return <Home />
  const one = !b
  if (a === 'work') return one ? <WorkPage /> : projects.some((p) => p.id === b) ? <CaseStudy params={{ slug: b }} /> : <NotFound />
  if (a === 'devlogs') return one ? <DevlogsPage /> : devlogs.some((d) => d.id === b) ? <DevlogPage params={{ slug: b }} /> : <NotFound />
  if (a === 'notes') return one ? <NotesPage /> : notes.some((n) => n.id === b) ? <NotePage params={{ slug: b }} /> : <NotFound />
  if (one && a === 'about') return <AboutPage />
  if (one && a === 'resume') return <ResumePage />
  if (one && a === 'off-duty') return <OffDutyPage />
  if (one && a === 'contact') return <ContactPage />
  if (one && a === 'colophon') return <ColophonPage />
  return <NotFound />
}

function note(text: string) {
  let el = document.getElementById('preview-note')
  if (!el) { el = document.createElement('div'); el.id = 'preview-note'; el.setAttribute('role', 'status'); el.className = 'fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border-2 border-bd bg-mint px-5 py-2.5 font-extrabold text-plum shadow-sticker'; document.body.appendChild(el) }
  el.textContent = text; el.hidden = false
  setTimeout(() => { if (el) el.hidden = true }, 2800)
}

function App() {
  const path = usePathname()
  useEffect(() => { window.scrollTo(0, 0) }, [path])
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest('a'); if (!a) return
      const href = a.getAttribute('href') ?? ''
      if (href.startsWith('#') && !href.startsWith('#/')) { // in-page jump links
        e.preventDefault(); const el = document.getElementById(href.slice(1)); el?.scrollIntoView({ behavior: 'smooth' }); if (href === '#main') el?.focus()
      } else if (a.hasAttribute('download') || href === '/rss.xml') { e.preventDefault(); note('This works on the live website.') }
    }
    document.addEventListener('click', onClick); return () => document.removeEventListener('click', onClick)
  }, [])
  return (
    <Providers>
      <MascotSprite />
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-page px-5 pb-8 outline-none">{page(path)}</main>
      <Footer />
    </Providers>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
