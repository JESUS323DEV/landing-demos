import { eur } from '../lib/carrito'
import BotonAnadir from './BotonAnadir'

/* Tarjeta de un producto de la tienda: foto, nombre, precio, precio al por mayor y botón de añadir.
   Al pulsar la foto o el nombre se llama a onVer(producto), que abre la ficha */
export default function TarjetaProducto({ producto: p, onVer }) {
  return (
    <article className="group">
      <button type="button" onClick={() => onVer(p)} aria-label={`Ver ${p.nombre}`} className="block w-full text-left">
        <div className="aspect-[4/5] overflow-hidden bg-demo-surface">
          <img
            src={p.imagen}
            alt=""
            loading="lazy"
            className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${p.stock === 0 ? 'opacity-50 grayscale' : ''}`}
          />
        </div>
        <span className="mt-4 block font-demo-heading text-[clamp(1.05rem,2.4vw,1.35rem)] leading-snug tracking-tight text-demo-text">{p.nombre}</span>
        <span className="mt-2 block font-demo-body text-base font-semibold text-demo-text">{eur(p.precio)}</span>
        {p.stock > 0 && p.stock <= 5 && (
          <span className="mt-0.5 block font-demo-body text-sm text-demo-primary">Quedan {p.stock}</span>
        )}
        {p.mayor && (
          <span className="mt-0.5 block font-demo-body text-sm text-demo-muted">
            Desde {p.mayor.desde} uds. <span className="text-demo-primary">{eur(p.mayor.precio)}</span>
          </span>
        )}
      </button>
      <div className="mt-4"><BotonAnadir producto={p} /></div>
    </article>
  )
}
