'use client'
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

type Name = 'ghost' | 'cat' | 'star' | 'book' | 'dumpling' | 'cloud'
const NAMES: Record<Name, string> = { ghost: 'Mochi the ghost', cat: 'Miso the cat', star: 'Twinkle the star', book: 'Page the book', dumpling: 'Bao the dumpling', cloud: 'Nimbus the cloud' }

// A small character that pops in once, hops when pressed and says one short line.
// Place it inside a `relative` parent; position it with `className`.
export default function Mascot({ name, say, className = '' }: { name: Name; say: string; className?: string }) {
  const [bubble, setBubble] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>()
  const size = name === 'cat' ? 'h-[65px] w-24' : 'h-20 w-20'
  return (
    <motion.button
      type="button" aria-label={`Say hi to ${NAMES[name]}`}
      className={`absolute z-10 leading-none ${className}`}
      initial={{ y: 36, scale: 0.7, opacity: 0 }} whileInView={{ y: 0, scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ type: 'spring', stiffness: 260, damping: 15 }}
      whileHover={{ rotate: [0, -8, 8, -4, 0], transition: { duration: 0.5 } }} whileTap={{ scale: 0.94, y: -6 }}
      onClick={() => { setBubble(true); clearTimeout(timer.current); timer.current = setTimeout(() => setBubble(false), 2400) }}
    >
      <svg className={`${size} overflow-visible`} style={{ filter: 'var(--m-shadow)' }} aria-hidden="true"><use href={`#${name}`} /></svg>
      {bubble && (
        <span role="status" className="absolute bottom-full left-1/2 mb-1.5 w-max max-w-[210px] -translate-x-1/2 rounded-[14px] border-2 border-bd bg-surf px-3.5 py-0.5 text-center font-hand text-[19px] font-semibold leading-tight text-plum shadow-[0_3px_0_var(--bd)]">
          {say}
        </span>
      )}
    </motion.button>
  )
}
