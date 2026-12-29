import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import Reveal from './Reveal'
import c from '../content'
export default function Proposal({ onReplay }) {
  const [yes, setYes] = useState(false)
  const [tease, setTease] = useState(-1)
  return (
    <section className="relative grid min-h-dvh place-items-center overflow-hidden bg-wine px-7 py-16 text-center text-cream">
      {yes && Array.from({ length: 18 }, (_, i) => (
        <motion.span key={i} aria-hidden className="absolute bottom-0 text-blush" style={{ left: `${(i * 37) % 95}%` }}
          initial={{ y: 40, opacity: 1 }} animate={{ y: '-100vh', opacity: 0 }}
          transition={{ duration: 3 + (i % 4), delay: (i % 6) * 0.3 }}>
          <Heart fill="currentColor" size={14 + (i % 3) * 8} />
        </motion.span>
      ))}
      {yes ? (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <p className="font-serif text-4xl">Well, I guess this is the beginning of something special. ❤️</p>
          <p className="mt-8 font-hand text-2xl text-blush">Distance might keep us in different places, but I’d love to make this work with you.</p>
          <button onClick={onReplay} className="mt-12 underline underline-offset-4">Read it again</button>
        </motion.div>
      ) : (
        <div>
          <Reveal><p className="font-hand text-2xl text-blush">There’s just one thing left to ask…</p></Reveal>
          <Reveal delay={1.4}>
            <h2 className="my-10 font-serif text-5xl leading-tight">{c.name}, will you be my girlfriend? ♡</h2>
            <button onClick={() => setYes(true)} className="mb-4 w-full max-w-xs rounded-full bg-cream py-4 text-wine">Yes, obviously! ❤️</button>
            <br />
            <button onClick={() => setTease(t => (t + 1) % c.teases.length)} className="w-full max-w-xs rounded-full border border-cream/50 py-4">Let me tease you first 🙃</button>
            <p aria-live="polite" className="mt-6 min-h-16 font-hand text-2xl text-blush">{c.teases[tease]}</p>
          </Reveal>
        </div>
      )}
    </section>
  )
}
