import Reveal from './Reveal'
import c from '../content'
export default function Memories() {
  return (
    <section className="mx-auto max-w-md px-8 py-20">
      <h2 className="mb-10 font-serif text-4xl">Our little memory</h2>
      <ol className="space-y-12 border-l border-rose/40 pl-6">
        {c.memories.map((m, i) => (
          <li key={m.title}>
            <Reveal>
              <figure className={`bg-white p-3 pb-5 shadow-lg ${i % 2 ? 'rotate-2' : '-rotate-2'}`}>
                <img src={m.photo} alt={m.title} className="aspect-square w-full object-cover" />
                <figcaption className="pt-3 text-center">
                  <h3 className="font-hand text-2xl">{m.title}</h3>
                  <p className="text-sm text-rose">{m.text}</p>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
