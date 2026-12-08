import Link from 'next/link'
import Mascot from '@/components/Mascot'

export default function NotFound() {
  return (
    <section className="relative pt-20 text-center">
      <Mascot name="cat" say="Nothing here. Try the links below." className="left-1/2 -translate-x-1/2" />
      <h1 className="mt-24 text-4xl">That page isn’t here</h1>
      <p className="mx-auto mb-6 mt-3 max-w-[44ch] text-mute">The link may be old or mistyped. These pages will get you moving again.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn">Home</Link><Link href="/work/" className="btn btn-alt">Work</Link><Link href="/contact/" className="btn btn-alt">Contact</Link>
      </div>
    </section>
  )
}
