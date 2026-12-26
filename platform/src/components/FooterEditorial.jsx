import { Link } from 'react-router-dom'
import AvisoCookies from './AvisoCookies'

/* ── Pie de página editorial (opt-in con footer.variant: 'editorial') ──
   Fondo negro y a todo el ancho. Una fila: logo y frase | secciones (en vertical) | redes (en vertical) | botón.
   Debajo, una línea fina con los derechos reservados y los enlaces legales. Sin iconos ni tarjetas.
   Lee los enlaces de secciones de nav.desktopLinks, las redes de demo.social y los textos legales de demo.legal.
   footer: { variant, text, cta { label, href }, sections { title, links[] } (opcional), social { title }, legal }
   enPortada: false cuando se pinta en otra página (los enlaces de sección vuelven a la portada y bajan hasta la sección) */

const NOMBRES_RED = { instagram: 'Instagram', whatsapp: 'WhatsApp', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube' }

const CLASE_ENLACE = 'group relative inline-block font-demo-body text-base text-demo-bg/80 transition-colors hover:text-demo-bg'
const Raya = () => (
  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-demo-accent transition-transform duration-300 group-hover:scale-x-100" />
)

function Enlace({ href, children, externo }) {
  return (
    <a href={href} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={CLASE_ENLACE}>
      {children}
      <Raya />
    </a>
  )
}

export default function FooterEditorial({ demo, enPortada = true }) {
  const f = demo.footer
  const secciones = f.sections?.links ?? demo.nav?.desktopLinks ?? []
  const redes = (demo.social ?? []).filter((s) => s.href)
  const legales = Object.entries(demo.legal ?? {}).map(([clave, p]) => ({ clave, label: p.short ?? p.title }))
  const anio = new Date().getFullYear()
  const portada = `/demo/${demo.slug}`

  return (
    <footer className="bg-demo-text py-16 text-demo-bg md:py-20">
      <div className="mx-auto max-w-[96rem] px-6 md:px-12">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr] md:gap-16">
          <div className="flex max-w-md items-start gap-4">
            {demo.nav?.logo && <img src={demo.nav.logo} alt="" className="h-14 w-14 shrink-0 rounded-full" />}
            <div>
              <p className="font-demo-heading text-2xl tracking-tight">{demo.name}</p>
              {f.text && <p className="mt-2 font-demo-body text-base leading-relaxed text-demo-bg/65">{f.text}</p>}
            </div>
          </div>

          {/* En móvil, secciones y redes van en dos columnas; desde md se integran en la rejilla principal */}
          <div className="grid grid-cols-2 gap-6 md:contents">
          <div>
            <p className="mb-5 font-demo-body text-sm text-demo-bg/50">{f.sections?.title ?? 'Secciones'}</p>
            <ul className="flex flex-col gap-3">
              {secciones.map((l) => (
                <li key={l.href}>
                  {enPortada && l.href.startsWith('#') ? (
                    <Enlace href={l.href}>{l.label}</Enlace>
                  ) : (
                    <Link
                      to={l.href.startsWith('/') ? l.href : portada}
                      state={l.href.startsWith('/') ? undefined : { ancla: l.href }}
                      className={CLASE_ENLACE}
                    >
                      {l.label}
                      <Raya />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 font-demo-body text-sm text-demo-bg/50">{f.social?.title ?? 'Síguenos'}</p>
            <ul className="flex flex-col gap-3">
              {redes.map((s) => (
                <li key={s.platform}>
                  <Enlace href={s.href} externo>{NOMBRES_RED[s.platform] ?? s.platform} ↗</Enlace>
                </li>
              ))}
            </ul>
          </div>
          </div>

          {f.cta && (
            <div>
              <a
                href={f.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-demo-accent px-8 py-3.5 font-demo-body text-base font-semibold text-white transition hover:brightness-90"
              >
                {f.cta.label}
              </a>
            </div>
          )}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-8 font-demo-body text-sm text-demo-bg/55 md:mt-20 md:flex-row md:items-center md:justify-between">
          <p>© {anio} {demo.name}. {f.legal ?? 'Todos los derechos reservados.'}</p>
          {legales.length > 0 && (
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {legales.map((l) => (
                <li key={l.clave}>
                  <Link to={`${portada}/${l.clave}`} className="text-demo-bg/70 transition-colors hover:text-demo-bg">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <AvisoCookies demo={demo} />
    </footer>
  )
}
