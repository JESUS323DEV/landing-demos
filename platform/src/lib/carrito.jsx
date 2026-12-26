import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import CarritoPanel from '../components/CarritoPanel'

/* Carrito de una demo con tienda (demo.tienda).
   Se guarda en el navegador (localStorage) por demo, así que sobrevive a recargas y a cambiar de página.
   El precio al por mayor se aplica por producto: desde mayor.desde unidades del mismo, esa línea usa mayor.precio.
   También recuerda el último pedido enviado (guardarPedido) para poder repetirlo con un botón (repetirUltimo).
   Los importes se calculan en céntimos para no arrastrar decimales.
   Uso: <CarritoProvider demo={demo}> envuelve la página; useCarrito() devuelve el carrito (o null si la demo no tiene tienda). */

const Ctx = createContext(null)
export const useCarrito = () => useContext(Ctx)

export const eur = n => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })
export const precioUnitario = (p, cantidad) => (p.mayor && cantidad >= p.mayor.desde ? p.mayor.precio : p.precio)

const MAX = 99
const clave = slug => `carrito-${slug}`
const clavePedido = slug => `pedido-${slug}`

function leer(slug) {
  try {
    const v = JSON.parse(localStorage.getItem(clave(slug)) ?? '{}')
    return v && typeof v === 'object' ? v : {}
  } catch {
    return {}
  }
}

function leerPedido(slug) {
  try {
    const v = JSON.parse(localStorage.getItem(clavePedido(slug)) ?? 'null')
    return v && typeof v === 'object' && v.cantidades ? v : null
  } catch {
    return null
  }
}

export function CarritoProvider({ demo, children }) {
  const productos = demo.tienda?.productos
  const [cantidades, setCantidades] = useState(() => (productos ? leer(demo.slug) : {}))
  const [abierto, setAbierto] = useState(false)
  const [ultimo, setUltimo] = useState(() => (productos ? leerPedido(demo.slug) : null)) // { fecha, cantidades }

  useEffect(() => {
    if (!productos) return
    try { localStorage.setItem(clave(demo.slug), JSON.stringify(cantidades)) } catch { /* sin almacenamiento: el carrito vive solo en esta visita */ }
  }, [cantidades, demo.slug, productos])

  useEffect(() => {
    if (!productos || !ultimo) return
    try { localStorage.setItem(clavePedido(demo.slug), JSON.stringify(ultimo)) } catch { /* ídem */ }
  }, [ultimo, demo.slug, productos])

  const valor = useMemo(() => {
    if (!productos) return null
    const lineas = productos
      .filter(p => cantidades[p.id] > 0 && (p.stock == null || p.stock > 0))
      .map(p => {
        const cantidad = p.stock == null ? cantidades[p.id] : Math.min(cantidades[p.id], p.stock)
        const unitario = precioUnitario(p, cantidad)
        return { producto: p, cantidad, unitario, mayorista: unitario !== p.precio, centimos: Math.round(unitario * 100) * cantidad }
      })
    const cambiar = (id, delta) =>
      setCantidades(c => {
        const stock = productos.find(p => p.id === id)?.stock
        const n = Math.min(stock == null ? MAX : Math.min(MAX, stock), Math.max(0, (c[id] ?? 0) + delta))
        const nuevo = { ...c }
        if (n) nuevo[id] = n
        else delete nuevo[id]
        return nuevo
      })
    // Último pedido, con los precios de hoy y solo con los productos que siguen existiendo
    const lineasUltimo = ultimo
      ? productos
          .filter(p => ultimo.cantidades[p.id] > 0)
          .map(p => ({ producto: p, cantidad: ultimo.cantidades[p.id] }))
      : []
    const ultimoPedido = lineasUltimo.length
      ? {
          fecha: ultimo.fecha,
          count: lineasUltimo.reduce((s, l) => s + l.cantidad, 0),
          total: lineasUltimo.reduce((s, l) => s + Math.round(precioUnitario(l.producto, l.cantidad) * 100) * l.cantidad, 0) / 100,
          cantidades: Object.fromEntries(lineasUltimo.map(l => [l.producto.id, l.cantidad])),
        }
      : null
    return {
      demo,
      lineas,
      ultimoPedido,
      guardarPedido: () => setUltimo({ fecha: new Date().toISOString(), cantidades }),
      repetirUltimo: () => ultimoPedido && setCantidades({ ...ultimoPedido.cantidades }),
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
  }, [productos, cantidades, ultimo, abierto, demo])

  if (!valor) return children
  return (
    <Ctx.Provider value={valor}>
      {children}
      <CarritoPanel />
    </Ctx.Provider>
  )
}
