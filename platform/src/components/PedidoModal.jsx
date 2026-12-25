import { useEffect, useRef, useState } from 'react'
import { eur } from '../lib/carrito'

/* Modal para enviar el pedido, en dos pasos.
   Paso 1: confirmar que se quiere enviar (Confirmar / Volver).
   Paso 2: resumen completo con precios y botón "Enviar por WhatsApp", que abre WhatsApp con el pedido ya escrito.
   Al enviar se vacía el carrito y pasa al paso 3, con un enlace por si WhatsApp no llegó a abrirse.
   Necesita demo.tienda.whatsapp (enlace base https://wa.me/número). */

function mensaje(c) {
  const filas = c.lineas.map(l =>
    `- ${l.cantidad} x ${l.producto.nombre} (${eur(l.unitario)} ud.${l.mayorista ? ', precio al por mayor' : ''}) = ${eur(l.centimos / 100)}`,
  )
  return ['Hola, quiero hacer este pedido:', '', ...filas, '', `Total: ${eur(c.subtotal)}`, '', 'Gracias.'].join('\n')
}

export default function PedidoModal({ c, paso, setPaso }) {
  const [url, setUrl] = useState(null)
  const primero = useRef(null)

  // El foco pasa al primer botón al abrir y al cambiar de paso
  useEffect(() => {
    primero.current?.focus()
  }, [paso])

  useEffect(() => {
    if (!paso) setUrl(null)
  }, [paso])

  if (!paso) return null

  const unidades = c.count === 1 ? '1 producto' : `${c.count} productos`
  const enviar = () => {
    const enlace = `${c.demo.tienda.whatsapp}?text=${encodeURIComponent(mensaje(c))}`
    window.open(enlace, '_blank', 'noopener')
    setUrl(enlace)
    c.guardarPedido()
    c.vaciar()
    setPaso(3)
  }
  const terminar = () => {
    setPaso(0)
    c.cerrar()
  }

  const principal = 'w-full rounded-full bg-demo-primary px-8 py-4 font-demo-body text-base font-semibold text-white transition-[filter] hover:brightness-90'
  const secundario = 'w-full rounded-full border border-demo-text/30 px-8 py-3.5 font-demo-body text-base font-semibold text-demo-text transition-colors hover:border-demo-text hover:bg-demo-text hover:text-demo-bg'

  return (
    <div className="absolute inset-0 z-10 flex items-end justify-center sm:items-center sm:p-6">
      <div onClick={() => setPaso(0)} className="absolute inset-0 bg-demo-text/50" />
      <div
        key={paso}
        role="dialog"
        aria-modal="true"
        aria-label={paso === 1 ? 'Confirmar pedido' : paso === 2 ? 'Resumen del pedido' : 'Pedido enviado'}
        className="relative flex max-h-[90svh] w-full flex-col rounded-t-[1.25rem] bg-demo-bg p-6 shadow-2xl animate-[aparecer_350ms_ease-out_both] motion-reduce:animate-none sm:max-w-md sm:rounded-[1.25rem] sm:p-8"
      >
        {paso === 1 ? (
          <>
            <h2 className="font-demo-heading text-[1.75rem] leading-tight tracking-tight text-demo-text">¿Confirmas tu pedido?</h2>
            <p className="mt-4 font-demo-body text-base leading-relaxed text-demo-muted">
              Tienes {unidades} en el carrito por un total de <span className="font-semibold text-demo-text">{eur(c.subtotal)}</span>. Si lo confirmas, verás el resumen completo antes de enviarlo.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <button ref={primero} type="button" onClick={() => setPaso(2)} className={principal}>Confirmar</button>
              <button type="button" onClick={() => setPaso(0)} className={secundario}>Volver</button>
            </div>
          </>
        ) : paso === 3 ? (
          <>
            <h2 className="font-demo-heading text-[1.75rem] leading-tight tracking-tight text-demo-text">Ya casi está</h2>
            <p className="mt-4 font-demo-body text-base leading-relaxed text-demo-muted">
              Se ha abierto WhatsApp con tu pedido. Pulsa enviar allí para terminar. Hemos vaciado el carrito.
            </p>
            {url && (
              <p className="mt-3 font-demo-body text-sm leading-relaxed text-demo-muted">
                Si no se ha abierto,{' '}
                <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-demo-primary underline underline-offset-4 hover:opacity-80">
                  pulsa aquí
                </a>.
              </p>
            )}
            <div className="mt-8">
              <button ref={primero} type="button" onClick={terminar} className={principal}>Seguir comprando</button>
            </div>
          </>
        ) : (
          <>
            <h2 className="font-demo-heading text-[1.75rem] leading-tight tracking-tight text-demo-text">Resumen del pedido</h2>
            <ul className="mt-5 min-h-0 flex-1 overflow-y-auto border-t border-demo-text/10">
              {c.lineas.map(l => (
                <li key={l.producto.id} className="flex items-baseline justify-between gap-4 border-b border-demo-text/10 py-3.5">
                  <div className="min-w-0">
                    <p className="font-demo-body text-base text-demo-text">{l.cantidad} x {l.producto.nombre}</p>
                    <p className="mt-0.5 font-demo-body text-sm text-demo-muted">
                      {eur(l.unitario)} la unidad{l.mayorista && <span className="text-demo-primary">, precio al por mayor</span>}
                    </p>
                  </div>
                  <p className="shrink-0 font-demo-body text-base font-semibold text-demo-text">{eur(l.centimos / 100)}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-baseline justify-between">
              <span className="font-demo-body text-base text-demo-muted">Total</span>
              <span className="font-demo-heading text-3xl tracking-tight text-demo-text">{eur(c.subtotal)}</span>
            </div>
            <p className="mt-3 font-demo-body text-sm leading-relaxed text-demo-muted">
              Se abrirá WhatsApp con tu pedido ya escrito y el carrito se vaciará.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <button ref={primero} type="button" onClick={enviar} className={principal}>Enviar por WhatsApp</button>
              <button type="button" onClick={() => setPaso(0)} className={secundario}>Volver al carrito</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
