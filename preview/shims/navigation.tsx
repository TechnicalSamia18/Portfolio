import { useSyncExternalStore } from 'react'

// Tiny stand-in for next/navigation: the route lives in the address hash (#/work/?topic=vision).
const read = () => { const h = location.hash.replace(/^#/, ''); return h.startsWith('/') ? h : '/' }
const subscribe = (cb: () => void) => { addEventListener('hashchange', cb); return () => removeEventListener('hashchange', cb) }
const route = () => useSyncExternalStore(subscribe, read, () => '/')

export const usePathname = () => route().split('?')[0].replace(/\/?$/, '/')
export const useSearchParams = () => new URLSearchParams(route().split('?')[1] ?? '')
export const useRouter = () => ({
  push: (url: string) => { location.hash = url },
  replace: (url: string) => { location.replace(location.href.split('#')[0] + '#' + url) },
})
