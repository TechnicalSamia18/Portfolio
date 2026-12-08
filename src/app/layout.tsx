import type { Metadata } from 'next'
import '@fontsource/fraunces/600.css'
import '@fontsource/fraunces/800.css'
import '@fontsource/nunito/400.css'
import '@fontsource/nunito/600.css'
import '@fontsource/nunito/800.css'
import '@fontsource/caveat/600.css'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Providers from '@/components/Providers'
import MascotSprite from '@/components/MascotSprite'
import { SITE_URL, site } from '@/lib/content'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Samia Rehman | Software Engineer', template: '%s | Samia Rehman' },
  description: site.sub,
  openGraph: { title: 'Samia Rehman | Software Engineer', description: site.sub, type: 'website', siteName: 'Samia Rehman', images: ['/social.png'] },
  alternates: { types: { 'application/rss+xml': '/rss.xml' } },
  twitter: { card: 'summary_large_image' },
}

// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <Providers>
          <MascotSprite />
          <a href="#main" className="skip-link">Skip to content</a>
          <Nav />
          <main id="main" tabIndex={-1} className="mx-auto w-full max-w-page px-5 pb-8 outline-none">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
