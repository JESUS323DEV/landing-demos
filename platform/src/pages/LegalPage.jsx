import { useLayoutEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getDemoBySlug } from '../demos'
import { applyTheme, resetTheme } from '../lib/applyTheme'
import Footer from '../components/Footer'

/* Página de un texto legal de una demo (aviso legal, privacidad, cookies).
   Lee demo.legal[clave]: { title, updated, sections[{ h, p[] }] }. Los datos entre [corchetes] son pendientes. */

export default function LegalPage() {
  const { slug, pagina } = useParams()
  const demo = getDemoBySlug(slug)
  const doc = demo?.legal?.[pagina]

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [slug, pagina])

  useLayoutEffect(() => {
    if (!demo) return
    applyTheme(demo.theme)
    return () => resetTheme()
  }, [demo])

  if (!demo || !doc) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-950 text-white">
        <p className="text-gray-400">Página no encontrada.</p>
        <Link to="/" className="mt-2 text-sm text-blue-400 hover:underline">Volver al inicio</Link>
      </div>
    )
  }

  return (
    <div className="bg-demo-bg">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <Link to={`/demo/${demo.slug}`} className="flex items-center gap-3">
          {demo.nav?.logo && <img src={demo.nav.logo} alt="" className="h-11 w-11 rounded-full" />}
          <span className="font-demo-heading text-lg font-semibold text-demo-text">{demo.name}</span>
        </Link>
        <Link to={`/demo/${demo.slug}`} className="font-demo-body text-base text-demo-primary underline underline-offset-4 hover:opacity-80">
          Volver a la web
        </Link>
      </header>

      <main className="mx-auto max-w-3xl px-5 pb-28 pt-16 md:pb-40 md:pt-24">
        <h1 className="font-demo-heading text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.08] tracking-tight text-demo-text">{doc.title}</h1>
        {doc.updated && <p className="mt-4 font-demo-body text-sm text-demo-muted">{doc.updated}</p>}

        <div className="mt-14 flex flex-col gap-10 md:mt-20 md:gap-12">
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-demo-heading text-2xl tracking-tight text-demo-text md:text-3xl">{s.h}</h2>
              {s.p.map((t, i) => (
                <p key={i} className="mt-4 font-demo-body text-base leading-relaxed text-demo-muted md:text-lg">{t}</p>
              ))}
            </section>
          ))}
        </div>
      </main>

      <Footer demo={demo} enPortada={false} />
    </div>
  )
}
