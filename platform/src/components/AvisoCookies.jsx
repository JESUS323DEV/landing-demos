import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

/* ── Aviso de cookies (opt-in con demo.cookies) ──
   Solo visual: guarda la elección en este navegador (cookies-<slug>) para no volver a salir, pero todavía no activa ni desactiva nada.
   Cuando haya cookies o herramientas de terceros reales, la elección 'aceptadas' o 'rechazadas' es lo que hay que leer para cargarlas o no.
   demo.cookies: { text, link (nombre de la página legal, por defecto 'cookies'), accept, reject } */

const clave = slug => `cookies-${slug}`

export default function AvisoCookies({ demo }) {
  const c = demo.cookies
  const [mostrar, setMostrar] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!c) return
    try {
      if (localStorage.getItem(clave(demo.slug))) return
    } catch { /* sin acceso al almacenamiento: se muestra igualmente */ }
    setMostrar(true)
    const t = setTimeout(() => setVisible(true), 600)
    return () => clearTimeout(t)
  }, [c, demo.slug])

  if (!c || !mostrar) return null

  const elegir = valor => {
    try { localStorage.setItem(clave(demo.slug), valor) } catch { /* nada */ }
    setVisible(false)
    setTimeout(() => setMostrar(false), 300)
  }

  const boton = 'flex-1 rounded-[2px] px-4 py-3 font-demo-body text-base font-semibold transition-[filter,background-color,color]'

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className={`fixed inset-x-3 bottom-3 z-[60] border border-demo-text/15 bg-demo-bg p-5 shadow-[0_10px_40px_rgba(0,0,0,0.18)] transition-all duration-300 ease-out md:inset-x-auto md:bottom-6 md:left-6 md:max-w-md ${visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
    >
      <p className="font-demo-body text-base leading-relaxed text-demo-text">
        {c.text}{' '}
        <Link to={`/demo/${demo.slug}/${c.link ?? 'cookies'}`} className="underline underline-offset-4 transition-opacity hover:opacity-70">
          Política de cookies
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => elegir('rechazadas')} className={`${boton} border border-demo-text/30 text-demo-text hover:bg-demo-text hover:text-demo-bg`}>
          {c.reject ?? 'Rechazar'}
        </button>
        <button type="button" onClick={() => elegir('aceptadas')} className={`${boton} bg-demo-primary text-white hover:brightness-90`}>
          {c.accept ?? 'Aceptar'}
        </button>
      </div>
    </div>
  )
}
