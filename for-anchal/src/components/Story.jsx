import Reveal from './Reveal'
import c from '../content'
export default function Story() {
  return (
    <section className="mx-auto max-w-md px-8">
      {c.story.map((line, i) => (
        <div key={line} className="flex min-h-[70dvh] items-center">
          <Reveal><p className={`font-serif text-4xl leading-snug ${i % 2 ? 'text-right italic text-rose' : ''}`}>{line}</p></Reveal>
        </div>
      ))}
    </section>
  )
}
