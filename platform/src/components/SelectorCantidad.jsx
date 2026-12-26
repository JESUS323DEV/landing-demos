/* Selector de cantidad: − 1 +. Con "ancho" ocupa todo el ancho disponible. Con "compacto" es más bajo (lista del carrito) */
export default function SelectorCantidad({ valor, onMenos, onMas, ancho = false, nombre = '', sinMas = false, compacto = false }) {
  const boton = `flex ${compacto ? 'h-9 w-9' : 'h-11 w-11'} shrink-0 items-center justify-center font-demo-body text-xl leading-none text-demo-text transition-colors hover:text-demo-primary`
  return (
    <div className={`${ancho ? 'flex w-full' : 'inline-flex'} items-center justify-between rounded-full border border-demo-text/30`}>
      <button type="button" onClick={onMenos} aria-label={`Quitar una unidad${nombre ? ` de ${nombre}` : ''}`} className={boton}>−</button>
      <span className="min-w-6 text-center font-demo-body text-base font-semibold tabular-nums text-demo-text" aria-live="polite">{valor}</span>
      <button type="button" onClick={onMas} disabled={sinMas} aria-label={`Añadir una unidad${nombre ? ` de ${nombre}` : ''}`} className={`${boton} disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:text-demo-text`}>+</button>
    </div>
  )
}
