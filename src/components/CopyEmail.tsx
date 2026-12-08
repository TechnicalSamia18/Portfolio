'use client'
import { useState } from 'react'

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button type="button" className="btn btn-alt" onClick={async () => { try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2500) } catch {} }}>
      <span aria-live="polite">{copied ? 'Email copied ✓' : 'Copy email'}</span>
    </button>
  )
}
