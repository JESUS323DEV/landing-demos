import { useState } from 'react'
import Reveal from '../components/Reveal'

/* ── Preguntas frecuentes: título a la izquierda y acordeón a la derecha (en móvil, apilado) ──
   Sin iconos ni tarjetas. La pregunta abierta lleva el subrayado rosa y el "+" pasa a "−".
   config: id, title, items[{ q, a }] */

function Pregunta({ q, a, abierta, onToggle, id }) {
  return (
    <div className="border-t border-demo-text/15 last:border-b">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={abierta}
        aria-controls={id}
        className="flex w-full items-baseline justify-between gap-6 py-6 text-left md:py-8"
      >
        <span
          className={`font-demo-heading text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.25] tracking-tight text-demo-text ${
            abierta ? 'underline decoration-demo-primary decoration-[0.06em] underline-offset-[0.2em]' : ''
          }`}
        >
          {q}
        </span>
        <span aria-hidden="true" className="font-demo-body text-2xl leading-none text-demo-primary">
          {abierta ? '−' : '+'}
        </span>
      </button>
      <div
        id={id}
        className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
          abierta ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-xl pb-8 font-demo-body text-base leading-relaxed text-demo-muted md:text-lg">{a}</p>
        </div>
      </div>
    </div>
  )
}

export default function FaqSection({ config }) {
  const [abierta, setAbierta] = useState(0)

  return (
    <section id={config.id} className="bg-demo-bg pb-24 pt-28 md:pb-32 md:pt-40">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1fr_1.4fr] md:gap-24">
        <Reveal>
          <h2 className="font-demo-heading text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.05] tracking-tight text-demo-text">
            {config.title}
          </h2>
        </Reveal>
        <Reveal delay={150}>
          {config.items.map((it, i) => (
            <Pregunta
              key={i}
              id={`faq-${config.id}-${i}`}
              q={it.q}
              a={it.a}
              abierta={abierta === i}
              onToggle={() => setAbierta(abierta === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
