import type { Metadata } from 'next'
import { StickyNote } from '@/components/ui'

export const metadata: Metadata = { title: 'How this site was designed', description: 'The colours, type and design principles behind this portfolio.' }

const SWATCHES = [['cream', '#FFF6F1'], ['plum', '#3B2A3F'], ['lilac', '#DCC7E0'], ['blush', '#F8D9D6'], ['coral', '#E8998D'], ['mint', '#C9E6D6'], ['butter', '#FBE8A6']]

export default function ColophonPage() {
  return (
    <div className="pt-11">
      <p className="hand">behind the curtain</p>
      <h1 className="text-[clamp(30px,5vw,44px)]">How this site was designed</h1>
      <p className="mt-3 max-w-[56ch] text-mute">Soft colours, scrapbook details and a few mascots, with one rule: clear comes before cute. There is a light theme and a dark theme; in dark mode every pastel becomes a deeper shade.</p>
      <ul className="mt-6 flex list-none flex-wrap gap-2.5 p-0">
        {SWATCHES.map(([n, c]) => <li key={n} className="min-w-[110px] rounded-xl border-2 border-bd px-3 pb-1.5 pt-7 text-xs font-extrabold text-[#2B1F30]" style={{ background: c }}>{n}<br />{c}</li>)}
      </ul>
      <p className="mt-4 max-w-[56ch] text-mute">Type: Fraunces for headings, Nunito for text, Caveat for small handwritten labels.</p>
      <h2 className="mt-12 text-[30px]">Norman’s four principles, here</h2>
      <div className="mt-4 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
        <div className="stick bg-butter" style={{ ['--r' as string]: '-1.5deg' } as React.CSSProperties}><b>Affordance</b>Buttons look raised and sink when pressed. Cards lift when you point at them.</div>
        <div className="stick bg-mint" style={{ ['--r' as string]: '1deg' } as React.CSSProperties}><b>Signifier</b>Words on every status and action: Finished, In progress, Read, Go.</div>
        <div className="stick bg-blush" style={{ ['--r' as string]: '-0.5deg' } as React.CSSProperties}><b>Mapping</b>Older is left and newer is right. Filters sit right above the results.</div>
        <div className="stick bg-lilac" style={{ ['--r' as string]: '1.2deg' } as React.CSSProperties}><b>Feedback</b>Chips fill, counts update, forms explain, mascots hop.</div>
      </div>
    </div>
  )
}
