import Img from '../components/Img'
import Reveal from '../components/Reveal'

/* ── Envíos y pagos: dos bloques de texto editorial ──
   Fondo negro, título, y dos bloques ("Envíos" y "Pagos"), cada uno con su nombre pequeño y una o dos frases en
   tipografía grande donde los métodos van en cursiva. Una foto vertical estrecha desplazada hacia abajo y líneas finas.
   Sin iconos, tarjetas ni listas.
   config: id, title, blocks[{ label, text }] (las palabras entre *asteriscos* van en cursiva), image { src, alt }, closing */

function Texto({ text }) {
  return text.split('*').map((parte, i) => (i % 2 ? <em key={i} className="italic">{parte}</em> : parte))
}

export default function EnviosPagosSection({ config }) {
  return (
    <section id={config.id} className="bg-demo-text py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5">
        <div className="border-t border-white/15 pt-10 md:pt-14">
          <Reveal>
            <h2 className="font-demo-heading text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.05] tracking-tight text-demo-bg">{config.title}</h2>
          </Reveal>

          <div className="mt-14 grid gap-12 md:mt-24 md:grid-cols-[17rem_1fr] md:gap-20">
            {config.image?.src && (
              <Reveal delay={120} className="order-2 md:order-1 md:mt-24">
                <div className="aspect-[4/5] overflow-hidden bg-white/5 md:aspect-[3/4]">
                  <Img src={config.image.src} alt={config.image.alt ?? ''} loading="lazy" className="h-full w-full object-cover" />
                </div>
              </Reveal>
            )}
            <div className="order-1 flex max-w-3xl flex-col gap-12 md:order-2 md:gap-16">
              {config.blocks.map((b, i) => (
                <Reveal key={i} delay={i * 120} className={i > 0 ? 'border-t border-white/15 pt-10 md:pt-14' : ''}>
                  <p className="mb-4 font-demo-body text-base text-demo-bg/55">{b.label}</p>
                  <p className="font-demo-heading text-[clamp(1.5rem,2.8vw,2.4rem)] leading-[1.3] tracking-tight text-demo-bg">
                    <Texto text={b.text} />
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {config.closing && (
          <Reveal className="mt-20 border-t border-white/15 pt-6 md:mt-28">
            <p className="font-demo-body text-base text-demo-bg/60">{config.closing}</p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
