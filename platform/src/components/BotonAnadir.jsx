import { useCarrito } from '../lib/carrito'
import SelectorCantidad from './SelectorCantidad'

/* Botón de añadir al carrito de un producto: "Añadir al carrito" y, una vez añadido, el selector de cantidad */
export default function BotonAnadir({ producto }) {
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
