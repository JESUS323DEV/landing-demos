import { useLayoutEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { getDemoBySlug } from '../demos'
import { applyTheme, resetTheme } from '../lib/applyTheme'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SelectorCantidad from '../components/SelectorCantidad'
import { CarritoProvider, useCarrito, eur } from '../lib/carrito'

/* Página de catálogo de una demo con tienda (demo.tienda).
   Categorías como enlaces de texto, buscador y orden con una línea fina, y rejilla de productos.
   La categoría y el orden van en la dirección (?cat=pinzas&orden=precio-asc), para poder compartir el filtro.
   demo.tienda: { title, intro, categorias[{ id, label }], productos[{ id, categoria, nombre, precio, mayor{ desde, precio }, imagen, alt }] } */

const ORDENES = [
  { id: 'destacados',  label: 'Destacados' },
  { id: 'precio-asc',  label: 'Precio: de menor a mayor' },
  { id: 'precio-desc', label: 'Precio: de mayor a menor' },
  { id: 'nombre',      label: 'Nombre' },
]

const CAMPO =
  'border-0 border-b border-demo-text/25 bg-transparent px-0 pb-2 pt-1 font-demo-body text-base text-demo-text ' +
  'placeholder:text-demo-muted/60 transition-colors focus:border-demo-primary focus:outline-none focus:ring-0'

// Quita tildes y mayúsculas para que "pestanas" encuentre "Pestañas"
const limpiar = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

// Botón de añadir de cada tarjeta: "Añadir" y, una vez añadido, el selector de cantidad
function BotonAnadir({ producto }) {
  const carrito = useCarrito()
  const n = carrito.cantidad(producto.id)
  if (n > 0) {
    return (
      <SelectorCantidad
        ancho
        valor={n}
        nombre={producto.nombre}
        onMenos={() => carrito.restar(producto.id)}
        onMas={() => carrito.sumar(producto.id)}
      />
    )
  }
  return (
    <button
      type="button"
      onClick={() => carrito.sumar(producto.id)}
      aria-label={`Añadir ${producto.nombre} al carrito`}
      className="h-11 w-full rounded-full border border-demo-text/30 font-demo-body text-sm font-semibold text-demo-text transition-colors hover:border-demo-text hover:bg-demo-text hover:text-demo-bg"
    >
      Añadir al carrito
    </button>
  )
}

export default function TiendaPage() {
  const { slug } = useParams()
  const demo = getDemoBySlug(slug)

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useLayoutEffect(() => {
    if (!demo) return
    applyTheme(demo.theme)
    return () => resetTheme()
  }, [demo])

  if (!demo?.tienda) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-950 text-white">
        <p className="text-gray-400">Página no encontrada.</p>
        <Link to="/" className="mt-2 text-sm text-blue-400 hover:underline">Volver al inicio</Link>
      </div>
    )
  }

  return (
    <CarritoProvider demo={demo}>
      <Tienda demo={demo} />
    </CarritoProvider>
  )
}

function Tienda({ demo }) {
  const t = demo.tienda
  const [params, setParams] = useSearchParams()
  const [busqueda, setBusqueda] = useState('')
  const cat = params.get('cat') ?? 'todo'
  const orden = params.get('orden') ?? 'destacados'

  const productos = useMemo(() => {
    const q = limpiar(busqueda.trim())
    let lista = t.productos.filter(
      p => (cat === 'todo' || p.categoria === cat) && (!q || limpiar(p.nombre).includes(q)),
    )
    if (orden === 'precio-asc') lista = [...lista].sort((a, b) => a.precio - b.precio)
    else if (orden === 'precio-desc') lista = [...lista].sort((a, b) => b.precio - a.precio)
    else if (orden === 'nombre') lista = [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
    return lista
  }, [t, cat, orden, busqueda])

  const cambiar = (clave, valor, porDefecto) => {
    const nuevo = new URLSearchParams(params)
    if (valor === porDefecto) nuevo.delete(clave)
    else nuevo.set(clave, valor)
    setParams(nuevo, { replace: true })
  }

  const categorias = [{ id: 'todo', label: 'Todo' }, ...t.categorias]

  return (
    <div className="min-h-screen bg-demo-bg">
      <Navbar demo={demo} enPortada={false} />

      <main className="mx-auto max-w-7xl px-5 pb-28 pt-28 md:pb-40 md:pt-36">
        <h1 className="font-demo-heading text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.05] tracking-tight text-demo-text">{t.title}</h1>
        {t.intro && (
          <p className="mt-6 max-w-xl font-demo-body text-[clamp(1rem,0.7rem+1.2vw,1.25rem)] leading-relaxed text-demo-muted lg:text-lg">{t.intro}</p>
        )}

        <div className="mt-12 md:mt-16">
          <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Categorías">
            <div className="flex min-w-max gap-8 border-b border-demo-text/15">
              {categorias.map(c => {
                const on = cat === c.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => cambiar('cat', c.id, 'todo')}
                    className={`-mb-px whitespace-nowrap border-b-2 pb-3 font-demo-body text-base transition-colors ${
                      on ? 'border-demo-primary text-demo-text' : 'border-transparent text-demo-muted hover:text-demo-text'
                    }`}
                  >
                    {c.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-demo-body text-sm text-demo-muted" aria-live="polite">
              {productos.length} {productos.length === 1 ? 'producto' : 'productos'}
            </p>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-10">
              <label className="block">
                <span className="sr-only">Buscar</span>
                <input
                  type="search"
                  value={busqueda}
                  onChange={e => setBusqueda(e.target.value)}
                  placeholder="Buscar un producto"
                  className={`${CAMPO} w-full sm:w-64`}
                />
              </label>
              <label className="block">
                <span className="sr-only">Ordenar</span>
                <select
                  value={orden}
                  onChange={e => cambiar('orden', e.target.value, 'destacados')}
                  className={`${CAMPO} w-full cursor-pointer sm:w-auto`}
                >
                  {ORDENES.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </label>
            </div>
          </div>
        </div>

        {productos.length > 0 ? (
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-14 md:grid-cols-3 md:gap-x-6 md:gap-y-14 lg:grid-cols-4">
            {productos.map(p => (
              <li key={p.id}>
                <article className="group">
                  <div className="aspect-[4/5] overflow-hidden bg-demo-surface">
                    <img
                      src={p.imagen}
                      alt={p.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <h2 className="mt-4 font-demo-heading text-[clamp(1.05rem,2.4vw,1.35rem)] leading-snug tracking-tight text-demo-text">{p.nombre}</h2>
                  <p className="mt-2 font-demo-body text-base font-semibold text-demo-text">{eur(p.precio)}</p>
                  {p.mayor && (
                    <p className="mt-0.5 font-demo-body text-sm text-demo-muted">
                      Desde {p.mayor.desde} uds. <span className="text-demo-primary">{eur(p.mayor.precio)}</span>
                    </p>
                  )}
                  <div className="mt-4"><BotonAnadir producto={p} /></div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-16 max-w-md">
            <p className="font-demo-heading text-2xl tracking-tight text-demo-text">No hay productos con ese filtro.</p>
            <button
              type="button"
              onClick={() => { setBusqueda(''); setParams({}, { replace: true }) }}
              className="mt-5 font-demo-body text-base font-semibold text-demo-primary underline underline-offset-4 hover:opacity-80"
            >
              Quitar los filtros
            </button>
          </div>
        )}
      </main>

      <Footer demo={demo} enPortada={false} />
    </div>
  )
}
