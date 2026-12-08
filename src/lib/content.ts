import raw from '@/data/content.json'

export const TOPICS: Record<string, string> = {
  game: 'Games', vision: 'Computer vision', security: 'Security', web: 'Web', low: 'Low-level', hw: 'Hardware', research: 'Research', soft: 'Software',
}
export const STATUS: Record<string, string> = { done: 'Finished', wip: 'In progress', tbc: 'To confirm' }
export const NOTE_KINDS: Record<string, string> = { why: 'Why I built it', how: 'How it works', hole: 'Rabbit holes' }
export const NOTE_EMOJI: Record<string, string> = { why: '💡', how: '⚙️', hole: '🕳️' }

export type Link = { label: string; url: string }
export type Project = {
  id: string; t: string; topic: string; st: 'done' | 'wip' | 'tbc'; fl?: number | boolean; e?: string; c?: string
  stack: string; sum: string; r?: Link[]; prob?: string; build?: string[]; res?: string
  role?: string; timeline?: string; tricky?: string; reflect?: string; demo?: string; img?: string
  context?: string; team?: string; date?: string
  gallery?: { img: string; alt: string }[]
}
export type Devlog = { id: string; t: string; topic: string; proj?: string; sum: string; e?: string; img?: string; video?: string; chapters?: { at: string; label: string }[] }
export type NoteSection = { heading: string; body: string; img?: string; alt?: string }
export type Note = { id: string; c: string; t: string; m?: string; s: string; topic?: string; related?: string; img?: string; sections: NoteSection[] }
export type Place = { id: string; type: 'been' | 'dream'; e: string; t: string; line: string; img?: string }
export type Book = { id: string; t: string; a?: string; s: string; n?: string; c?: string; h?: number; img?: string }
export type KitchenGroup = { id: string; e: string; t: string; sp?: boolean | number; items: string[]; img?: string }
export type PathStep = { id: string; when: string; t: string; p: string; img?: string }
export type Badge = { id: string; kind: string; t: string; line?: string }
export type SkillGroup = { id: string; g: string; items: string[] }
export type Community = { id: string; t: string }
export type NaturePhoto = { id: string; img: string; caption?: string; where?: string }
export type Site = {
  h1: string; sub: string; abt: string; bio: string; email: string; github: string; linkedin: string
  photo?: string; degree?: string; cgpa?: string; langs?: string
}

type Content = {
  projects: Project[]; devlogs: Devlog[]; notes: Note[]; places: Place[]; books: Book[]; kitchen: KitchenGroup[]
  timeline: PathStep[]; nature: NaturePhoto[]; badges: Badge[]; skills: SkillGroup[]; community: Community[]; site: Site
}
export const content = raw as unknown as Content
export const { projects, devlogs, notes, places, books, kitchen, timeline, nature, badges, skills, community, site } = content

// Only projects with a real picture are shown as picture cards.
export const featured = projects.filter((p) => p.fl && p.img)
export const projectById = (id?: string) => projects.find((p) => p.id === id)
export const gradientClass = (c?: string) => (c ? `im-${c}` : '')
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://samiarehman.dev'

// Turns a YouTube or Vimeo link into a privacy-friendly embed address (or null when there is no valid video).
export function embedUrl(video?: string): string | null {
  if (!video) return null
  try {
    const u = new URL(video); const host = u.hostname.replace(/^www\./, '')
    const yt = host === 'youtu.be' ? u.pathname.slice(1) : ['youtube.com', 'm.youtube.com'].includes(host) ? u.searchParams.get('v') : null
    if (yt && /^[A-Za-z0-9_-]{11}$/.test(yt)) return `https://www.youtube-nocookie.com/embed/${yt}`
    if (host === 'vimeo.com' && /^\/\d+$/.test(u.pathname)) return `https://player.vimeo.com/video/${u.pathname.slice(1)}`
  } catch { /* not a valid address */ }
  return null
}
