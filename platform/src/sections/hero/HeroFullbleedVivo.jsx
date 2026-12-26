import EnlaceInterno from '../../components/EnlaceInterno'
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

  // Botones: los de config.cta y config.ctaSecondary valen para escritorio. Con config.mobile { cta, ctaSecondary }
  // el móvil (por debajo de lg) tiene los suyos
  const BASE = { escritorio: 'hidden lg:inline-flex', movil: 'inline-flex lg:hidden', todos: 'inline-flex' }
  const botones = []
  const poner = (cfg, principal, donde) => cfg && botones.push({ ...cfg, principal, visible: BASE[donde] })
  if (config.mobile) {
    poner(config.cta, true, 'escritorio')
    poner(config.ctaSecondary, false, 'escritorio')
    poner(config.mobile.cta, true, 'movil')
    poner(config.mobile.ctaSecondary, false, 'movil')
  } else {
    poner(config.cta, true, 'todos')
    poner(config.ctaSecondary, false, 'todos')
  }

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

      <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-end px-5 pb-[clamp(4.5rem,12svh,8rem)] pt-32 text-white lg:justify-center lg:pb-16">
        <div className="max-w-4xl">
          <h1 className="font-demo-heading leading-[1.02] tracking-tight text-[clamp(2.6rem,12vw,4.5rem)] lg:text-[clamp(2.6rem,1.6rem+4.4vw,6rem)]">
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
            className="mt-[clamp(2rem,1.4rem+1.6vw,2.75rem)] max-w-[32em] font-demo-body text-[clamp(1.0625rem,0.5rem+2.4vw,1.375rem)] leading-relaxed lg:mt-8 lg:max-w-md lg:text-lg"
            // Blanco con un toque de rosa y algo más apagado que el titular: segundo nivel de lectura
            style={{ ...entra('aparecer', 800), color: 'color-mix(in srgb, color-mix(in srgb, var(--demo-accent) 22%, white) 85%, transparent)' }}
          >
            {config.description}
          </p>

          <div className="mt-[clamp(2rem,1.4rem+1.6vw,2.75rem)] flex flex-col items-center gap-3 min-[560px]:flex-row lg:mt-8" style={entra('aparecer', 1000)}>
            {botones.map((b, i) => (
              <EnlaceInterno
                key={i}
                href={b.href}
                className={`${b.visible} w-full max-w-[22rem] items-center justify-center rounded-[2px] px-[clamp(1.75rem,1rem+2vw,2.5rem)] py-[clamp(0.875rem,0.1rem+4vw,1.3rem)] font-demo-body text-[clamp(0.875rem,0.2rem+2.6vw,1.125rem)] font-semibold tracking-wide text-white min-[560px]:w-auto min-[560px]:min-w-[11rem] lg:px-8 lg:py-3.5 lg:text-sm ${
                  b.principal
                    ? 'bg-demo-primary transition-[filter] hover:brightness-90'
                    : 'border border-white/70 transition-colors hover:bg-white/10'
                }`}
              >
                {b.label}
              </EnlaceInterno>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
