import { useState } from 'react'
import c from '../content'
export default function Notes() {
  const [open, setOpen] = useState([])
  const toggle = i => setOpen(o => o.includes(i) ? o.filter(x => x !== i) : [...o, i])
  return (
    <section className="bg-wine px-6 py-20 text-cream">
      <h2 className="mb-2 text-center font-serif text-4xl">Things I like about you</h2>
      <p className="mb-8 text-center font-hand text-xl text-blush">tap a note</p>
      <div className="mx-auto grid max-w-md grid-cols-2 gap-4">
        {c.notes.map(([title, text], i) => (
          <button key={title} onClick={() => toggle(i)} aria-expanded={open.includes(i)}
            className={`min-h-36 p-4 text-wine transition ${i % 2 ? 'rotate-2' : '-rotate-2'} ${open.includes(i) ? 'rotate-0 bg-cream' : 'bg-blush'}`}>
            <span className={open.includes(i) ? 'font-hand text-xl' : 'font-serif text-2xl'}>{open.includes(i) ? text : title}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
