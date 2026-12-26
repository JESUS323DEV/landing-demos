import { useEffect, useRef } from 'react'
import { SocialLinks } from './SocialIcons'
import FormularioContacto from './FormularioContacto'

/* Modal de contacto (móvil): el mismo título, texto, redes y formulario que la sección Contacto (demo.contacto).
   Sube desde abajo, se cierra con el fondo, con "Cerrar" o con Escape */
export default function ContactoModal({ demo, abierto, onCerrar }) {
  const c = demo.contacto
  const cerrarRef = useRef(null)

  useEffect(() => {
    if (!abierto) return
    document.body.style.overflow = 'hidden'
    const onKey = e => { if (e.key === 'Escape') onCerrar() }
    window.addEventListener('keydown', onKey)
    cerrarRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [abierto, onCerrar])

  if (!c) return null

  return (
    <div className={`fixed inset-0 z-[70] lg:hidden ${abierto ? '' : 'pointer-events-none'}`} aria-hidden={!abierto}>
      <div
        onClick={onCerrar}
        className={`absolute inset-0 bg-demo-text/50 transition-opacity duration-300 motion-reduce:transition-none ${abierto ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={c.title}
        className={`absolute inset-x-0 bottom-0 flex max-h-[92svh] flex-col rounded-t-[1.25rem] bg-demo-bg shadow-2xl transition-[transform,visibility] duration-500 ease-out motion-reduce:transition-none ${
          abierto ? 'visible translate-y-0' : 'invisible translate-y-full'
        }`}
      >
        <div className="flex justify-end border-b border-demo-text/10 px-6 py-4">
          <button ref={cerrarRef} type="button" onClick={onCerrar} className="font-demo-body text-base text-demo-muted underline underline-offset-4 transition-colors hover:text-demo-text">
            Cerrar
          </button>
        </div>
        <div className="overflow-y-auto px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6">
          <h2 className="font-demo-heading text-[1.9rem] leading-[1.1] tracking-tight text-demo-text">{c.title}</h2>
          {c.text && <p className="mt-4 font-demo-body text-base leading-relaxed text-demo-muted">{c.text}</p>}
          {c.social?.length > 0 && (
            <div className="mt-6">
              {c.socialText && <p className="mb-3 font-demo-body text-base text-demo-muted">{c.socialText}</p>}
              <SocialLinks social={c.social} size="md" color />
            </div>
          )}
          <FormularioContacto f={c.form} className="mt-8" />
        </div>
      </div>
    </div>
  )
}
