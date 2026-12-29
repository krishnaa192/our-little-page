import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion'
import Opening from './components/Opening'
import Story from './components/Story'
import Notes from './components/Notes'
import Memories from './components/Memories'
import Letter from './components/Letter'
import Proposal from './components/Proposal'
import MusicToggle from './components/MusicToggle'
export default function App() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const replay = () => { window.scrollTo(0, 0); setOpen(false) }
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {!open ? <Opening key="open" onOpen={() => setOpen(true)} /> : (
          <motion.main key="story" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-40 h-1 origin-left bg-rose" />
            <Story /><Notes /><Memories /><Letter /><Proposal onReplay={replay} />
          </motion.main>
        )}
      </AnimatePresence>
      <MusicToggle />
    </MotionConfig>
  )
}
