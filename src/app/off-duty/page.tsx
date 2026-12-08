import type { Metadata } from 'next'
import Bookshelf from '@/components/Bookshelf'
import Gallery from '@/components/Gallery'
import Mascot from '@/components/Mascot'
import PassportBrowser from '@/components/PassportBrowser'
import { PageHead } from '@/components/ui'
import { books, kitchen, nature, places } from '@/lib/content'

export const metadata: Metadata = { title: 'Off-duty', description: 'Food I cook, books I read, places I have been and photos I took.' }

const Section = ({ id, hand, title, mascot, children }: { id: string; hand: string; title: string; mascot: React.ReactNode; children: React.ReactNode }) => (
  <section id={id} className="relative mt-20 scroll-mt-28">{mascot}<p className="hand">{hand}</p><h2 className="text-[30px]">{title}</h2>{children}</section>
)

export default function OffDutyPage() {
  return (
    <div>
      <PageHead hand="off the clock" title="Off-duty">Food I cook, books I read, places I have been and photos I took. Jump to a corner:</PageHead>
      <nav aria-label="On this page" className="mt-4 flex flex-wrap gap-2">
        {[['kitchen', '🍳 Kitchen'], ['shelf', '📚 Bookshelf'], ['passport', '🧳 Passport'], ['nature', '🌿 Nature']].map(([id, l]) => <a key={id} href={`#${id}`} className="chip no-underline">{l}</a>)}
      </nav>

      <Section id="kitchen" hand="random cooking adventures" title="What’s cooking" mascot={<Mascot name="dumpling" say="Is it done? Smell test says maybe." className="-top-2 right-0 rotate-6" />}>
        <p className="mt-2 text-mute">Pasta is my superpower. Everything else is a very good side quest.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {kitchen.map((k, i) => (
            <article key={k.id} className={`rounded-[6px_20px_6px_20px] border-2 border-t-[10px] border-bd bg-surf px-4 pb-3 pt-3.5 ${k.sp ? '!border-t-[#3E8B86]' : '!border-t-[#6D5AA8]'}`} style={{ transform: `rotate(${i % 2 ? 1 : -1}deg)` }}>
              <span className={`done ${k.sp ? '' : 'done-wip'}`}>{k.sp ? 'Chef’s special ★' : 'On the menu'}</span>
              <h3 className="mb-2 text-[19px]"><span aria-hidden="true">{k.e}</span> {k.t}</h3>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{k.items.map((x) => <li key={x} className="rounded-[10px] border-2 border-bd bg-mint px-3 text-[15px] font-extrabold">{x}</li>)}</ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="shelf" hand="books I read" title="The bookshelf" mascot={<Mascot name="book" say="Shh, I’m at the good part." className="-top-2 right-0 -rotate-[5deg]" />}>
        <p className="mt-2 text-mute">Right now I’m reading one book. More will join the shelf soon.</p>
        <Bookshelf books={books} />
      </Section>

      <Section id="passport" hand="places I’ve been" title="Passport stamps" mascot={<Mascot name="cloud" say="Take me with you next time!" className="-top-2 right-0 rotate-[5deg]" />}>
        <PassportBrowser places={places} />
      </Section>

      <Section id="nature" hand="pictures I took" title="Capture the nature" mascot={<Mascot name="star" say="Look at that sky!" className="-top-2 right-0 -rotate-[5deg]" />}>
        <p className="mt-2 text-mute">Hills, lakes and trails, through my own lens. Tap a photo to see it bigger.</p>
        {nature.length
          ? <Gallery className="mt-6" shots={nature.map((n) => ({ img: n.img, cap: [n.caption, n.where].filter(Boolean).join(' · ') }))} />
          : <div className="mt-6 rounded-2xl border-2 border-dashed border-mauve p-6 text-center text-mute">Photos from my walks are coming soon 🌿</div>}
      </Section>
    </div>
  )
}
