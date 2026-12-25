import { useEffect, useState } from 'react'
import Img from '../../components/Img'

/* ── Fullbleed vivo: portada a pantalla completa con movimiento ──
   - Las fotos se turnan con un fundido y cada una se acerca despacio mientras se ve.
   - El titular sube línea a línea desde una máscara y después aparecen la descripción y los botones.
   - Con "reducir movimiento" activado en el sistema no hay turno de fotos, ni zoom, ni animación de entrada.
   config: title, titleHighlight, titleUnderline (parte de titleHighlight que se subraya en rosa), description, cta, ctaSecondary, images[{ src, alt }], interval (ms, por defecto 6500) */
const FADE = 1600
const ZOOM = 9000

export default function HeroFullbleedVivo({ config }) {
  const images = (config.images ?? []).filter(i => i.src)
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [active, setActive] = useState(0)
  const [started, setStarted] = useState(false)

  // El zoom de la primera foto arranca un instante después de pintar, para que se vea la transición
  useEffect(() => {
    if (reduced) return
    const t = setTimeout(() => setStarted(true), 60)
    return () => clearTimeout(t)
  }, [reduced])

  useEffect(() => {
    if (reduced || images.length < 2) return
    const id = setInterval(() => setActive(a => (a + 1) % images.length), config.interval ?? 6500)
    return () => clearInterval(id)
  }, [reduced, images.length, config.interval])

  // titleUnderline: parte de titleHighlight que va subrayada en rosa
  const subIdx = config.titleUnderline && config.titleHighlight ? config.titleHighlight.indexOf(config.titleUnderline) : -1

  const entra = (nombre, ms, extra = '') => (reduced ? undefined : { animation: `${nombre} 1s cubic-bezier(0.2, 0.7, 0.2, 1) ${ms}ms both${extra}` })

  return (
    <section id="hero" className="relative flex min-h-[100svh] overflow-hidden bg-demo-text">
      {images.map((img, i) => {
        const on = i === active
        return (
          <Img
            key={i}
            src={img.src}
            alt={img.alt ?? ''}
            fetchPriority={i === 0 ? 'high' : undefined}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: on ? 1 : 0,
              transform: !reduced && on && started ? 'scale(1.1)' : 'scale(1)',
              transition: reduced
                ? undefined
                : on
                  ? `opacity ${FADE}ms ease-in-out, transform ${ZOOM}ms linear`
                  : `opacity ${FADE}ms ease-in-out, transform 0s linear ${FADE}ms`,
            }}
          />
        )
      })}
      {/* Velo oscuro para que el texto se lea sobre todas las fotos */}
      <div className="absolute inset-0 bg-gradient-to-t from-demo-text/90 via-demo-text/45 to-demo-text/10 lg:bg-gradient-to-r lg:from-demo-text/85 lg:via-demo-text/45 lg:to-transparent" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-end px-5 pb-12 pt-32 text-white lg:justify-center lg:pb-16">
        <div className="max-w-4xl">
          <h1 className="font-demo-heading leading-[1.02] tracking-tight text-[clamp(2.6rem,6.2vw,6rem)]">
            <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <span className="block" style={entra('subir', 150)}>{config.title}</span>
            </span>
            {config.titleHighlight && (
              <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em] pr-[0.1em]">
                <em className="block font-normal italic">
                  {/* Toda la línea sube junta, con el subrayado ya puesto */}
                  <span className="block" style={entra('subir', 380)}>
                    {subIdx < 0 ? config.titleHighlight : (
                      <>
                        {config.titleHighlight.slice(0, subIdx)}
                        <span className="underline decoration-demo-accent decoration-[0.05em] underline-offset-[0.14em]">{config.titleUnderline}</span>
                        {config.titleHighlight.slice(subIdx + config.titleUnderline.length)}
                      </>
                    )}
                  </span>
                </em>
              </span>
            )}
          </h1>

          <p
            className="mt-8 max-w-md font-demo-body text-base leading-relaxed md:text-lg"
            // Blanco con un toque de rosa y algo más apagado que el titular: segundo nivel de lectura
            style={{ ...entra('aparecer', 800), color: 'color-mix(in srgb, color-mix(in srgb, var(--demo-accent) 22%, white) 85%, transparent)' }}
          >
            {config.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row" style={entra('aparecer', 1000)}>
            <a
              href={config.cta.href}
              className="inline-flex items-center justify-center rounded-full bg-demo-primary px-7 py-3.5 font-demo-body text-sm font-semibold tracking-wide text-white transition-[filter] hover:brightness-90"
            >
              {config.cta.label}
            </a>
            {config.ctaSecondary && (
              <a
                href={config.ctaSecondary.href}
                className="inline-flex items-center justify-center rounded-full border border-white/70 px-7 py-3.5 font-demo-body text-sm font-semibold tracking-wide text-white transition-colors hover:bg-white/10"
              >
                {config.ctaSecondary.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
