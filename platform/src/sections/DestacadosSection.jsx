import { useState } from 'react'
import Reveal from '../components/Reveal'
import EnlaceInterno from '../components/EnlaceInterno'
import TarjetaProducto from '../components/TarjetaProducto'
import ProductoModal from '../components/ProductoModal'

/* ── Productos destacados: un resumen de la tienda en la portada ──
   Rejilla de pocos productos con las mismas tarjetas y la misma ficha que la tienda, y un botón para ver el catálogo completo.
   Necesita el carrito (CarritoProvider), que ya envuelve la página de la demo.
   config: id, title, intro (opcional), productos[], packs { title, productos[] } (opcional, debajo de la rejilla), categorias[], cta { label, href } */

export default function DestacadosSection({ config }) {
  const [ver, setVer] = useState(null)
  if (!config.productos.length) return null
  const packs = config.packs?.productos ?? []

  return (
    <section id={config.id} className="bg-demo-surface py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="font-demo-heading text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.05] tracking-tight text-demo-text">{config.title}</h2>
          {config.intro && (
            <p className="mt-6 max-w-xl font-demo-body text-[clamp(1rem,0.7rem+1.2vw,1.25rem)] leading-relaxed text-demo-muted lg:text-lg">{config.intro}</p>
          )}
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-16 md:grid-cols-3 md:gap-x-6 md:gap-y-14">
          {config.productos.map(p => (
            <li key={p.id}>
              <TarjetaProducto producto={p} onVer={setVer} />
            </li>
          ))}
        </ul>

        {packs.length > 0 && (
          <div className="mt-20 md:mt-28">
            <Reveal>
              <h3 className="font-demo-heading text-[clamp(1.7rem,0.6rem+4vw,2.6rem)] leading-tight tracking-tight text-demo-text">{config.packs.title}</h3>
            </Reveal>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-10 md:grid-cols-3 md:gap-x-6 md:gap-y-14">
              {packs.map((p, i) => (
                <li key={p.id} className={i === 2 ? 'max-md:hidden' : ''}>
                  <TarjetaProducto producto={p} onVer={setVer} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {config.cta && (
          <Reveal className="mt-16 flex justify-center md:mt-24">
            <EnlaceInterno
              href={config.cta.href}
              className="inline-flex items-center justify-center rounded-full bg-demo-primary px-[clamp(1.75rem,1rem+2vw,2.5rem)] py-[clamp(0.875rem,0.1rem+4vw,1.3rem)] font-demo-body text-[clamp(0.875rem,0.2rem+2.6vw,1.125rem)] font-semibold text-white transition-[filter] hover:brightness-90 lg:px-8 lg:py-4 lg:text-base"
            >
              {config.cta.label}
            </EnlaceInterno>
          </Reveal>
        )}
      </div>

      {ver && <ProductoModal producto={ver} categorias={config.categorias} onCerrar={() => setVer(null)} />}
    </section>
  )
}
