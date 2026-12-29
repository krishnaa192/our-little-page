import Reveal from './Reveal'
import c from '../content'
export default function Letter() {
  return (
    <section className="bg-blush px-5 py-20">
      <div className="mx-auto max-w-md bg-[#fffaf3] px-7 py-10 shadow-xl">
        <p className="mb-6 font-hand text-3xl">{c.name},</p>
        {c.letter.map(line => (
          <Reveal key={line}><p className="mb-6 font-serif text-2xl leading-relaxed">{line}</p></Reveal>
        ))}
      </div>
    </section>
  )
}
