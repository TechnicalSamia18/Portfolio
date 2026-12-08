'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { devlogs } from '@/lib/content'

const LINKS: [string, string][] = [
  ['/', 'Home'], ['/work/', 'Work'], ...(devlogs.length ? ([['/devlogs/', 'Devlogs']] as [string, string][]) : []), ['/notes/', 'Notes'], ['/about/', 'About'], ['/off-duty/', 'Off-duty'],
]

export default function Nav() {
  const path = usePathname() ?? '/'
  const [open, setOpen] = useState(false)
  useEffect(() => { setOpen(false) }, [path])
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href))
  const item = 'rounded-full border-2 border-transparent px-3 py-1.5 text-[15px] font-extrabold whitespace-nowrap transition hover:bg-blush'

  return (
    <header className="sticky top-3 z-30 mx-auto mt-3 w-[calc(100%-20px)] max-w-nav">
      <div className="flex items-center gap-1 rounded-full border-2 border-bd bg-cream py-[7px] pl-[18px] pr-2 shadow-stickerlg">
        <Link href="/" className="mr-auto flex items-center gap-2 whitespace-nowrap pr-2.5 font-disp text-[19px] font-extrabold no-underline">
          <span className="text-coral" aria-hidden="true">✿</span> Samia Rehman
        </Link>
        <nav aria-label="Primary" className={`${open ? 'absolute left-0 right-0 top-[calc(100%+12px)] flex flex-col rounded-3xl border-2 border-bd bg-cream p-2.5 shadow-stickerlg' : 'hidden'} lg:static lg:flex lg:flex-row lg:items-center lg:gap-0.5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}>
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} aria-current={active(href) ? 'page' : undefined}
              className={`${item} ${open ? 'text-center' : ''} ${active(href) ? 'border-bd bg-lilac' : ''}`}>{label}</Link>
          ))}
          <Link href="/contact/" aria-current={active('/contact/') ? 'page' : undefined}
            className={`${item} ${open ? 'text-center' : ''} border-bd bg-coral`}>Contact</Link>
        </nav>
        <ThemeToggle />
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Open menu"
          className="ml-1 rounded-full border-2 border-bd bg-lilac px-3.5 py-1 text-[15px] font-extrabold lg:hidden">Menu</button>
      </div>
    </header>
  )
}
