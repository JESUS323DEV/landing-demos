import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCarrito, eur } from '../lib/carrito'
import SelectorCantidad from './SelectorCantidad'
import PedidoModal from './PedidoModal'

/* Panel del carrito: entra por la derecha en escritorio (lg) y sube desde abajo en móvil.
   Lista de productos con cantidad, subtotal y aviso del precio al por mayor.
   "Enviar pedido" abre un modal de dos pasos (confirmar y resumen) que acaba abriendo WhatsApp con el pedido escrito. */

export default function CarritoPanel() {
  const c = useCarrito()
  const cerrarRef = useRef(null)
  const { abierto, cerrar } = c
  const [confirmando, setConfirmando] = useState(false)
  const [paso, setPaso] = useState(0)
  const pasoRef = useRef(0)
  pasoRef.current = paso

  // Al cerrar el panel, o al quedarse sin productos, se olvida la confirmación de vaciar
  useEffect(() => {
    if (!abierto || c.lineas.length === 0) {
      setConfirmando(false)
      // Con el carrito vacío se cierra el modal, salvo en el paso 3, que se enseña justo después de enviar
      if (!abierto || pasoRef.current !== 3) setPaso(0)
    }
  }, [abierto, c.lineas.length])

  // Abierto: sin scroll de fondo, se cierra con Escape y el foco pasa al botón de cerrar
  useEffect(() => {
    if (!abierto) return
    document.body.style.overflow = 'hidden'
    // Con el modal abierto, Escape cierra solo el modal
    const onKey = e => {
      if (e.key !== 'Escape') return
      if (pasoRef.current) setPaso(0)
      else cerrar()
    }
    window.addEventListener('keydown', onKey)
    cerrarRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [abierto, cerrar])

  // Aviso: el producto al que menos le falta para el precio al por mayor (como mucho 5 unidades)
  const cerca = c.lineas
    .filter(l => l.producto.mayor && !l.mayorista && l.producto.mayor.desde - l.cantidad <= 5)
    .sort((a, b) => (a.producto.mayor.desde - a.cantidad) - (b.producto.mayor.desde - b.cantidad))[0]

  return (
    <div className={`fixed inset-0 z-[60] ${abierto ? '' : 'pointer-events-none'}`} aria-hidden={!abierto}>
      <div
        onClick={cerrar}
        className={`absolute inset-0 bg-demo-text/40 transition-opacity duration-300 motion-reduce:transition-none ${abierto ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Carrito"
        className={`absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col rounded-t-[1.25rem] bg-demo-bg shadow-2xl transition-[transform,visibility] duration-500 ease-out motion-reduce:transition-none lg:inset-y-0 lg:left-auto lg:right-0 lg:max-h-none lg:w-[27rem] lg:rounded-none ${
          abierto ? 'visible translate-y-0 lg:translate-x-0' : 'invisible translate-y-full lg:translate-x-full lg:translate-y-0'
        }`}
      >
        <header className="flex items-baseline justify-between border-b border-demo-text/10 px-6 py-5">
          <h2 className="font-demo-heading text-2xl tracking-tight text-demo-text">
            Tu carrito{c.count > 0 && <span className="ml-2 font-demo-body text-base text-demo-muted">({c.count})</span>}
          </h2>
          <button ref={cerrarRef} type="button" onClick={cerrar} className="font-demo-body text-base text-demo-muted underline underline-offset-4 transition-colors hover:text-demo-text">
            Cerrar
          </button>
        </header>

        {c.lineas.length === 0 ? (
          <div className="flex-1 px-6 py-12">
            <p className="font-demo-heading text-2xl tracking-tight text-demo-text">Tu carrito está vacío.</p>
            <p className="mt-3 max-w-xs font-demo-body text-base leading-relaxed text-demo-muted">Añade productos desde el catálogo y aparecerán aquí.</p>
            <Link
              to={`/demo/${c.demo.slug}/tienda`}
              onClick={cerrar}
              className="mt-6 inline-block font-demo-body text-base font-semibold text-demo-primary underline underline-offset-4 hover:opacity-80"
            >
              Ver el catálogo
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {c.lineas.map(l => (
                <li key={l.producto.id} className="flex gap-4 border-b border-demo-text/10 py-5">
                  <img src={l.producto.imagen} alt="" className="h-24 w-[4.5rem] shrink-0 bg-demo-surface object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="font-demo-heading text-lg leading-snug tracking-tight text-demo-text">{l.producto.nombre}</p>
                    <p className="mt-1 font-demo-body text-sm text-demo-muted">
                      {eur(l.unitario)} la unidad{l.mayorista && <span className="text-demo-primary">, precio al por mayor</span>}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <SelectorCantidad
                        valor={l.cantidad}
                        nombre={l.producto.nombre}
                        onMenos={() => c.restar(l.producto.id)}
                        onMas={() => c.sumar(l.producto.id)}
                      />
                      <p className="font-demo-body text-base font-semibold text-demo-text">{eur(l.centimos / 100)}</p>
                    </div>
                    <button type="button" onClick={() => c.quitar(l.producto.id)} className="mt-2 self-start font-demo-body text-sm text-demo-muted underline underline-offset-4 transition-colors hover:text-demo-text">
                      Quitar
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-demo-text/10 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
              {cerca && (
                <p className="mb-4 font-demo-body text-sm leading-relaxed text-demo-muted">
                  Añade {cerca.producto.mayor.desde - cerca.cantidad} más de <span className="text-demo-text">{cerca.producto.nombre}</span> y pasas al precio al por mayor ({eur(cerca.producto.mayor.precio)}).
                </p>
              )}
              <div className="flex items-baseline justify-between">
                <span className="font-demo-body text-base text-demo-muted">Subtotal</span>
                <span className="font-demo-heading text-2xl tracking-tight text-demo-text">{eur(c.subtotal)}</span>
              </div>
              <button
                type="button"
                onClick={() => setPaso(1)}
                className="mt-5 w-full rounded-full bg-demo-primary px-8 py-4 font-demo-body text-base font-semibold text-white transition-[filter] hover:brightness-90"
              >
                Enviar pedido
              </button>
              {confirmando ? (
                <div className="mt-4 flex items-center justify-center gap-6 font-demo-body text-base">
                  <span className="text-demo-muted">¿Vaciar el carrito?</span>
                  <button type="button" onClick={() => { c.vaciar(); setConfirmando(false) }} className="font-semibold text-demo-primary underline underline-offset-4 hover:opacity-80">
                    Sí, vaciar
                  </button>
                  <button type="button" onClick={() => setConfirmando(false)} className="text-demo-muted underline underline-offset-4 hover:text-demo-text">
                    Cancelar
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmando(true)}
                  className="mt-4 w-full rounded-full border border-demo-text/30 px-8 py-3.5 font-demo-body text-base font-semibold text-demo-text transition-colors hover:border-demo-text hover:bg-demo-text hover:text-demo-bg"
                >
                  Vaciar carrito
                </button>
              )}
            </footer>
          </>
        )}
      </aside>
      <PedidoModal c={c} paso={paso} setPaso={setPaso} />
    </div>
  )
}
