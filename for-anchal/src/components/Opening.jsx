import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import c from '../content'
export default function Opening({ onOpen }) {
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 1200); return () => clearTimeout(t) }, [])
  return (
    <motion.section exit={{ opacity: 0, y: -40 }} className="grid min-h-dvh place-items-center bg-blush px-8 text-center">
      {!ready ? (
        <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1 }} aria-label="Loading">
          <Heart className="text-rose" />
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="relative mx-auto mb-10 h-40 w-60 -rotate-3 bg-cream shadow-xl">
            <div className="h-24 bg-[#efe3d8] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
            <div className="absolute left-1/2 top-16 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-wine text-cream"><Heart size={20} /></div>
          </div>
          <h1 className="font-serif text-5xl">Hey, {c.name} ♡</h1>
          <p className="mt-3 font-hand text-2xl text-rose">I made a little something for you.</p>
          <button onClick={onOpen} className="mt-8 rounded-full bg-wine px-10 py-4 text-cream">Open it</button>
        </motion.div>
      )}
    </motion.section>
  )
}
