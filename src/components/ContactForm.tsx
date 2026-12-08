'use client'
import { useState } from 'react'

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT // e.g. a Formspree or Netlify Forms URL

export default function ContactForm({ email }: { email: string }) {
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') ?? '').trim(), mail = String(f.get('email') ?? '').trim(), message = String(f.get('message') ?? '').trim()
    if (f.get('website')) return // spam trap: real visitors never see this field
    const missing = !name ? ['name', 'your name'] : !/^\S+@\S+\.\S+$/.test(mail) ? ['email', 'a valid email'] : !message ? ['message', 'a message'] : null
    if (missing) {
      setError(`Please add ${missing[1]} so I can reply.`)
      ;(e.currentTarget.elements.namedItem(missing[0]) as HTMLElement | null)?.focus()
      return
    }
    setError('')
    if (!ENDPOINT) { // no form service connected yet: fall back to the visitor's email app
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(`${message}\n\n${name} (${mail})`)}`
      setDone(true); return
    }
    setBusy(true)
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name, email: mail, message }) })
      if (!r.ok) throw new Error()
      setDone(true); e.currentTarget.reset()
    } catch { setError(`The message did not send. Please try again, or email me at ${email}.`) } finally { setBusy(false) }
  }

  if (done) return <p role="status" className="rounded-2xl border-2 border-bd bg-mint p-5 font-extrabold">Thank you. Your message is on its way and I will reply soon.</p>
  return (
    <form onSubmit={onSubmit} noValidate>
      <label className="block font-extrabold">Your name<input name="name" autoComplete="name" className="input" /></label>
      <label className="mt-4 block font-extrabold">Your email<input name="email" type="email" autoComplete="email" className="input" /></label>
      <label className="mt-4 block font-extrabold">Message<textarea name="message" rows={4} className="input" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <button type="submit" className="btn mt-4" disabled={busy}>{busy ? 'Sending…' : 'Send message'}</button>
      <p role="alert" className="mt-1 min-h-[22px] text-sm font-extrabold" style={{ color: 'var(--err)' }}>{error}</p>
    </form>
  )
}
