import { useRef, useState } from 'react'
import { Music, VolumeX } from 'lucide-react'
import c from '../content'
export default function MusicToggle() {
  const audio = useRef(null)
  const [on, setOn] = useState(false)
  const [missing, setMissing] = useState(false)
  const toggle = () => on ? audio.current.pause() : audio.current.play().catch(() => setMissing(true))
  return (
    <>
      <audio ref={audio} src={c.music} loop preload="metadata" onPlay={() => setOn(true)} onPause={() => setOn(false)} onError={() => setMissing(true)} />
      {!missing && (
        <button onClick={toggle} aria-label={on ? 'Pause music' : 'Play music'} className="fixed bottom-4 right-4 z-40 rounded-full bg-cream p-3 text-wine shadow-lg">
          {on ? <Music size={18} /> : <VolumeX size={18} />}
        </button>
      )}
    </>
  )
}
