import { useEffect, useRef } from 'react'
import { eur } from '../lib/carrito'
import BotonAnadir from './BotonAnadir'

/* Ficha de un producto en un modal. En móvil ocupa casi toda la pantalla (foto arriba, texto con scroll y botones en columna
   abajo). En escritorio es un modal centrado con la foto a la izquierda y los botones en fila.
   producto: { nombre, categoria, precio, mayor{ desde, precio }, imagen, alt, descripcion, detalle[] }
   categorias: lista { id, label } para enseñar el nombre de la categoría */

export default function ProductoModal({ producto, categorias, onCerrar }) {
  const caja = useRef(null)

  // Sin scroll de fondo, se cierra con Escape y el foco entra en el modal
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = e => { if (e.key === 'Escape') onCerrar() }
    window.addEventListener('keydown', onKey)
    caja.current?.focus()
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onCerrar])

  const categoria = categorias.find(c => c.id === producto.categoria)?.label
  const parrafos = producto.detalle?.length ? producto.detalle : [producto.descripcion]

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center md:items-center md:p-8">
      <div onClick={onCerrar} className="absolute inset-0 bg-demo-text/50" />
      <div
        ref={caja}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={producto.nombre}
        className="relative flex h-[94svh] w-full flex-col overflow-hidden rounded-t-[1.25rem] bg-demo-bg shadow-2xl outline-none animate-[aparecer_350ms_ease-out_both] motion-reduce:animate-none md:h-auto md:max-h-[88svh] md:max-w-4xl md:flex-row md:rounded-[1.25rem]"
      >
        <img
          src={producto.imagen}
          alt={producto.alt}
          className="aspect-[4/3] w-full shrink-0 bg-demo-surface object-cover md:aspect-auto md:h-auto md:w-[42%]"
        />

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 overflow-y-auto px-6 pb-4 pt-6 md:px-10 md:pt-10">
            {categoria && <p className="font-demo-body text-sm text-demo-muted">{categoria}</p>}
            <h2 className="mt-2 font-demo-heading text-[clamp(1.6rem,4.4vw,2.2rem)] leading-tight tracking-tight text-demo-text">{producto.nombre}</h2>
            <p className="mt-4 font-demo-body text-xl font-semibold text-demo-text">{eur(producto.precio)}</p>
            {producto.mayor && (
              <p className="mt-1 font-demo-body text-sm text-demo-muted">
                Desde {producto.mayor.desde} uds. <span className="text-demo-primary">{eur(producto.mayor.precio)}</span> la unidad
              </p>
            )}
            {producto.stock === 0 && <p className="mt-3 font-demo-body text-sm font-semibold text-demo-primary">Agotado por ahora</p>}
            {producto.stock > 0 && producto.stock <= 5 && <p className="mt-3 font-demo-body text-sm font-semibold text-demo-primary">Quedan {producto.stock} unidades</p>}
            <div className="mt-6 flex flex-col gap-4">
              {parrafos.map((t, i) => (
                <p key={i} className="font-demo-body text-base leading-relaxed text-demo-muted">{t}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-demo-text/10 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 md:flex-row md:px-10 md:pb-8">
            <div className="md:flex-1"><BotonAnadir producto={producto} /></div>
            <button
              type="button"
              onClick={onCerrar}
              className="h-11 w-full rounded-full border border-demo-text/30 font-demo-body text-sm font-semibold text-demo-text transition-colors hover:border-demo-text hover:bg-demo-text hover:text-demo-bg md:flex-1"
            >
              Volver
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
