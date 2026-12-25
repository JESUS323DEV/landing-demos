import Reveal from '../components/Reveal'
import EnlaceInterno from '../components/EnlaceInterno'

/* ── Quiénes somos: frases grandes apiladas ──
   Tres o cuatro afirmaciones en tipografía grande, escalonadas hacia la derecha en escritorio, y debajo un párrafo corto
   con un enlace. Cada bloque aparece al entrar en pantalla (con "reducir movimiento" activado, ya visible).
   Todo es editable desde la configuración.
   config: id, label, statements[{ text, underline }], text, link { label, href }
   underline: parte de la frase que va en cursiva y subrayada en rosa */

function Statement({ text, underline }) {
  const i = underline ? text.indexOf(underline) : -1
  if (i < 0) return text
  return (
    <>
      {text.slice(0, i)}
      <em className="italic underline decoration-demo-primary decoration-[0.05em] underline-offset-[0.14em]">{underline}</em>
      {text.slice(i + underline.length)}
    </>
  )
}

// Cada frase se desplaza un poco más a la derecha que la anterior, solo en escritorio
const SANGRIA = ['', 'md:ml-[10%]', 'md:ml-[20%]', 'md:ml-[30%]']

export default function NosotrosSection({ config }) {
  return (
    <section id={config.id} className="bg-demo-bg py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5">
        {config.label && (
          <p className="mb-10 font-demo-body text-[clamp(1rem,0.8rem+0.8vw,1.125rem)] text-demo-muted md:mb-16 lg:text-base">{config.label}</p>
        )}

        <div className="flex flex-col gap-[clamp(2rem,1rem+3vw,3rem)] md:gap-12">
          {config.statements.map((s, i) => (
            <Reveal key={i} className={SANGRIA[i] ?? SANGRIA[3]}>
              <p className="font-demo-heading text-[clamp(1.7rem,0.6rem+5vw,3.1rem)] leading-[1.08] lg:text-[clamp(1.7rem,4.2vw,3.4rem)] tracking-tight text-demo-text">
                <Statement text={s.text} underline={s.underline} />
              </p>
            </Reveal>
          ))}
        </div>

        {(config.text || config.link) && (
          <Reveal delay={150} className="mt-16 max-w-md md:mt-24 md:ml-[50%]">
            {config.text && (
              <p className="whitespace-pre-line font-demo-body text-[clamp(1rem,0.7rem+1.2vw,1.25rem)] leading-relaxed text-demo-muted lg:text-lg">{config.text}</p>
            )}
            {config.link && (
              <EnlaceInterno
                href={config.link.href}
                className="mt-6 inline-block font-demo-body text-[clamp(1rem,0.7rem+1.2vw,1.25rem)] font-semibold lg:text-base text-demo-primary underline underline-offset-4 transition-opacity hover:opacity-80"
              >
                {config.link.label}
              </EnlaceInterno>
            )}
          </Reveal>
        )}
      </div>
    </section>
  )
}
