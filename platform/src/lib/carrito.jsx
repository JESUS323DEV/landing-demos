import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import CarritoPanel from '../components/CarritoPanel'

/* Carrito de una demo con tienda (demo.tienda).
   Se guarda en el navegador (localStorage) por demo, así que sobrevive a recargas y a cambiar de página.
   El precio al por mayor se aplica por producto: desde mayor.desde unidades del mismo, esa línea usa mayor.precio.
   Los importes se calculan en céntimos para no arrastrar decimales.
   Uso: <CarritoProvider demo={demo}> envuelve la página; useCarrito() devuelve el carrito (o null si la demo no tiene tienda). */

const Ctx = createContext(null)
export const useCarrito = () => useContext(Ctx)

export const eur = n => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })
export const precioUnitario = (p, cantidad) => (p.mayor && cantidad >= p.mayor.desde ? p.mayor.precio : p.precio)

const MAX = 99
const clave = slug => `carrito-${slug}`

function leer(slug) {
  try {
    const v = JSON.parse(localStorage.getItem(clave(slug)) ?? '{}')
    return v && typeof v === 'object' ? v : {}
  } catch {
    return {}
  }
}

export function CarritoProvider({ demo, children }) {
  const productos = demo.tienda?.productos
  const [cantidades, setCantidades] = useState(() => (productos ? leer(demo.slug) : {}))
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    if (!productos) return
    try { localStorage.setItem(clave(demo.slug), JSON.stringify(cantidades)) } catch { /* sin almacenamiento: el carrito vive solo en esta visita */ }
  }, [cantidades, demo.slug, productos])

  const valor = useMemo(() => {
    if (!productos) return null
    const lineas = productos
      .filter(p => cantidades[p.id] > 0)
      .map(p => {
        const cantidad = cantidades[p.id]
        const unitario = precioUnitario(p, cantidad)
        return { producto: p, cantidad, unitario, mayorista: unitario !== p.precio, centimos: Math.round(unitario * 100) * cantidad }
      })
    const cambiar = (id, delta) =>
      setCantidades(c => {
        const n = Math.min(MAX, Math.max(0, (c[id] ?? 0) + delta))
        const nuevo = { ...c }
        if (n) nuevo[id] = n
        else delete nuevo[id]
        return nuevo
      })
    return {
      demo,
      lineas,
      count: lineas.reduce((s, l) => s + l.cantidad, 0),
      subtotal: lineas.reduce((s, l) => s + l.centimos, 0) / 100,
      cantidad: id => cantidades[id] ?? 0,
      sumar: id => cambiar(id, 1),
      restar: id => cambiar(id, -1),
      quitar: id => cambiar(id, -MAX),
      vaciar: () => setCantidades({}),
      abierto,
      abrir: () => setAbierto(true),
      cerrar: () => setAbierto(false),
    }
  }, [productos, cantidades, abierto, demo])

  if (!valor) return children
  return (
    <Ctx.Provider value={valor}>
      {children}
      <CarritoPanel />
    </Ctx.Provider>
  )
}
