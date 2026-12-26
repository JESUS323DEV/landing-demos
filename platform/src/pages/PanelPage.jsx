import { useLayoutEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getDemoBySlug } from '../demos'
import { applyTheme, resetTheme } from '../lib/applyTheme'
import { eur } from '../lib/carrito'
import { leerCatalogo, guardarCatalogo, restablecerCatalogo, reducirImagen } from '../lib/catalogo'

/* Panel de la tienda de una demo (demo.tienda), SIN base de datos: es una simulación para enseñar al cliente.
   Los cambios se guardan en este navegador y la tienda los muestra. El acceso es de demostración (demo.panel),
   sin seguridad real: cuando haya base de datos, el acceso y el guardado se harán contra ella. */

const CAMPO =
  'w-full rounded-[2px] border border-demo-text/25 bg-white/60 px-3 py-2.5 font-demo-body text-base text-demo-text ' +
  'placeholder:text-demo-muted/60 focus:border-demo-primary focus:outline-none focus:ring-0'
const PRIMARIO = 'rounded-[2px] bg-demo-primary px-6 py-3 font-demo-body text-base font-semibold text-white transition-[filter] hover:brightness-90'
const SECUNDARIO = 'rounded-[2px] border border-demo-text/30 px-5 py-3 font-demo-body text-base font-semibold text-demo-text transition-colors hover:border-demo-text hover:bg-demo-text hover:text-demo-bg'
const ENLACE = 'font-demo-body text-base text-demo-muted underline underline-offset-4 transition-colors hover:text-demo-text'

const claveSesion = slug => `panel-${slug}`

function Etiqueta({ texto, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-demo-body text-sm text-demo-muted">{texto}</span>
      {children}
    </label>
  )
}

function Acceso({ demo, onEntrar }) {
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState(false)

  const enviar = e => {
    e.preventDefault()
    if (usuario.trim() === demo.panel.usuario && clave === demo.panel.clave) onEntrar()
    else setError(true)
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-5 py-16">
      {demo.nav?.logo && <img src={demo.nav.logo} alt="" className="h-14 w-14 rounded-full" />}
      <h1 className="mt-6 font-demo-heading text-3xl tracking-tight text-demo-text">Panel de la tienda</h1>
      <p className="mt-2 font-demo-body text-base text-demo-muted">{demo.name}</p>

      <form onSubmit={enviar} className="mt-8 flex flex-col gap-5">
        <Etiqueta texto="Usuario">
          <input className={CAMPO} value={usuario} onChange={e => { setUsuario(e.target.value); setError(false) }} autoComplete="username" required />
        </Etiqueta>
        <Etiqueta texto="Contraseña">
          <input className={CAMPO} type="password" value={clave} onChange={e => { setClave(e.target.value); setError(false) }} autoComplete="current-password" required />
        </Etiqueta>
        {error && <p className="font-demo-body text-sm text-demo-primary" role="alert">Usuario o contraseña incorrectos.</p>}
        <button type="submit" className={PRIMARIO}>Entrar</button>
      </form>

      <p className="mt-8 border-t border-demo-text/10 pt-5 font-demo-body text-sm leading-relaxed text-demo-muted">
        Acceso de demostración. Usuario <span className="font-semibold text-demo-text">{demo.panel.usuario}</span> y contraseña{' '}
        <span className="font-semibold text-demo-text">{demo.panel.clave}</span>.
      </p>
      <Link to={`/demo/${demo.slug}`} className={`${ENLACE} mt-4 self-start text-sm`}>Volver a la web</Link>
    </main>
  )
}

function Formulario({ inicial, categorias, onGuardar, onCancelar, onEliminar }) {
  const nuevo = !inicial
  const [f, setF] = useState(() => ({
    nombre: inicial?.nombre ?? '',
    categoria: inicial?.categoria ?? categorias[0].id,
    precio: inicial?.precio ?? '',
    mayorDesde: inicial?.mayor?.desde ?? 10,
    mayorPrecio: inicial?.mayor?.precio ?? '',
    stock: inicial?.stock ?? '',
    visible: inicial?.visible !== false,
    descripcion: inicial?.descripcion ?? '',
    detalle: (inicial?.detalle ?? []).join('\n\n'),
    imagen: inicial?.imagen ?? '',
  }))
  const [error, setError] = useState('')
  const [borrar, setBorrar] = useState(false)
  const poner = (campo, valor) => setF(x => ({ ...x, [campo]: valor }))

  const subirFoto = async e => {
    const archivo = e.target.files?.[0]
    if (!archivo) return
    try {
      poner('imagen', await reducirImagen(archivo))
      setError('')
    } catch {
      setError('No se pudo leer esa imagen.')
    }
  }

  const enviar = e => {
    e.preventDefault()
    const precio = parseFloat(String(f.precio).replace(',', '.'))
    if (!(precio >= 0)) return setError('Pon un precio válido.')
    const mayorPrecio = parseFloat(String(f.mayorPrecio).replace(',', '.'))
    const stock = String(f.stock).trim() === '' ? null : Math.max(0, parseInt(f.stock, 10) || 0)
    onGuardar({
      ...(inicial ?? {}),
      nombre: f.nombre.trim(),
      alt: f.nombre.trim(),
      categoria: f.categoria,
      precio,
      mayor: mayorPrecio > 0 ? { desde: Math.max(2, parseInt(f.mayorDesde, 10) || 10), precio: mayorPrecio } : undefined,
      stock,
      visible: f.visible,
      descripcion: f.descripcion.trim(),
      detalle: f.detalle.split(/\n\s*\n/).map(t => t.trim()).filter(Boolean),
      imagen: f.imagen,
    })
  }

  return (
    <form onSubmit={enviar} className="mx-auto max-w-3xl">
      <h2 className="font-demo-heading text-3xl tracking-tight text-demo-text">{nuevo ? 'Nuevo producto' : 'Editar producto'}</h2>

      <div className="mt-8 grid gap-6 md:grid-cols-[14rem_1fr] md:gap-10">
        <div>
          <div className="aspect-[4/5] overflow-hidden bg-demo-surface">
            {f.imagen ? <img src={f.imagen} alt="" className="h-full w-full object-cover" /> : (
              <div className="flex h-full items-center justify-center px-4 text-center font-demo-body text-sm text-demo-muted">Sin foto</div>
            )}
          </div>
          <label className={`${SECUNDARIO} mt-3 block cursor-pointer py-2.5 text-center text-sm`}>
            {f.imagen ? 'Cambiar foto' : 'Subir foto'}
            <input type="file" accept="image/*" onChange={subirFoto} className="sr-only" />
          </label>
        </div>

        <div className="flex flex-col gap-5">
          <Etiqueta texto="Nombre"><input className={CAMPO} value={f.nombre} onChange={e => poner('nombre', e.target.value)} required /></Etiqueta>
          <Etiqueta texto="Categoría">
            <select className={CAMPO} value={f.categoria} onChange={e => poner('categoria', e.target.value)}>
              {categorias.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </Etiqueta>
          <div className="grid grid-cols-3 gap-4">
            <Etiqueta texto="Precio (€)"><input className={CAMPO} inputMode="decimal" value={f.precio} onChange={e => poner('precio', e.target.value)} required /></Etiqueta>
            <Etiqueta texto="Mayor desde (uds.)"><input className={CAMPO} inputMode="numeric" value={f.mayorDesde} onChange={e => poner('mayorDesde', e.target.value)} /></Etiqueta>
            <Etiqueta texto="Precio mayor (€)"><input className={CAMPO} inputMode="decimal" value={f.mayorPrecio} onChange={e => poner('mayorPrecio', e.target.value)} /></Etiqueta>
          </div>
          <div className="grid grid-cols-2 items-end gap-4">
            <Etiqueta texto="Stock (vacío = sin límite)"><input className={CAMPO} inputMode="numeric" value={f.stock} onChange={e => poner('stock', e.target.value)} /></Etiqueta>
            <label className="flex items-center gap-3 pb-3 font-demo-body text-base text-demo-text">
              <input type="checkbox" checked={f.visible} onChange={e => poner('visible', e.target.checked)} className="h-5 w-5 accent-[var(--demo-primary)]" />
              Visible en la tienda
            </label>
          </div>
          <Etiqueta texto="Descripción corta (tarjeta)"><input className={CAMPO} value={f.descripcion} onChange={e => poner('descripcion', e.target.value)} /></Etiqueta>
          <Etiqueta texto="Descripción detallada (ficha). Separa los párrafos con una línea en blanco">
            <textarea className={`${CAMPO} resize-y`} rows={6} value={f.detalle} onChange={e => poner('detalle', e.target.value)} />
          </Etiqueta>
        </div>
      </div>

      {error && <p className="mt-6 font-demo-body text-sm text-demo-primary" role="alert">{error}</p>}

      <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-demo-text/10 pt-6">
        <button type="submit" className={PRIMARIO}>Guardar</button>
        <button type="button" onClick={onCancelar} className={SECUNDARIO}>Cancelar</button>
        {!nuevo && (
          <div className="ml-auto flex items-center gap-4 font-demo-body text-base">
            {borrar ? (
              <>
                <span className="text-demo-muted">¿Eliminar este producto?</span>
                <button type="button" onClick={onEliminar} className="font-semibold text-demo-primary underline underline-offset-4">Sí, eliminar</button>
                <button type="button" onClick={() => setBorrar(false)} className={ENLACE}>No</button>
              </>
            ) : (
              <button type="button" onClick={() => setBorrar(true)} className={ENLACE}>Eliminar</button>
            )}
          </div>
        )}
      </div>
    </form>
  )
}

export default function PanelPage() {
  const { slug } = useParams()
  const demo = getDemoBySlug(slug)
  const base = demo?.tienda?.productos
  const [dentro, setDentro] = useState(() => sessionStorage.getItem(claveSesion(slug)) === '1')
  const [lista, setLista] = useState(() => (base ? leerCatalogo(slug) ?? base : []))
  const [editando, setEditando] = useState(null) // null: lista | 'nuevo' | id
  const [aviso, setAviso] = useState('')
  const [restableciendo, setRestableciendo] = useState(false)

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [slug, editando, dentro])

  useLayoutEffect(() => {
    if (!demo) return
    applyTheme(demo.theme)
    return () => resetTheme()
  }, [demo])

  if (!demo?.tienda || !demo.panel) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-950 text-white">
        <p className="text-gray-400">Página no encontrada.</p>
        <Link to="/" className="mt-2 text-sm text-blue-400 hover:underline">Volver al inicio</Link>
      </div>
    )
  }

  const categorias = demo.tienda.categorias
  const nombreCategoria = id => categorias.find(c => c.id === id)?.label ?? id

  const guardar = nueva => {
    if (guardarCatalogo(slug, nueva)) {
      setLista(nueva)
      setAviso('')
      return true
    }
    setAviso('No hay espacio en el navegador para guardar los cambios. Prueba con fotos más pequeñas o restablece los datos de la demo.')
    return false
  }

  const cambiar = (id, cambios) => guardar(lista.map(p => (p.id === id ? { ...p, ...cambios } : p)))

  const guardarProducto = producto => {
    const ok = editando === 'nuevo'
      ? guardar([...lista, { ...producto, id: Math.max(0, ...lista.map(p => p.id)) + 1 }])
      : cambiar(editando, producto)
    if (ok) setEditando(null)
  }

  const eliminar = () => {
    if (guardar(lista.filter(p => p.id !== editando))) setEditando(null)
  }

  const restablecer = () => {
    restablecerCatalogo(slug)
    setLista(base)
    setRestableciendo(false)
    setAviso('')
  }

  const salir = () => {
    sessionStorage.removeItem(claveSesion(slug))
    setDentro(false)
  }

  if (!dentro) {
    return (
      <div className="bg-demo-bg">
        <Acceso demo={demo} onEntrar={() => { sessionStorage.setItem(claveSesion(slug), '1'); setDentro(true) }} />
      </div>
    )
  }

  const enEdicion = editando && editando !== 'nuevo' ? lista.find(p => p.id === editando) : null

  return (
    <div className="min-h-screen bg-demo-bg">
      <header className="border-b border-demo-text/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            {demo.nav?.logo && <img src={demo.nav.logo} alt="" className="h-10 w-10 rounded-full" />}
            <span className="font-demo-heading text-lg font-semibold text-demo-text">{demo.name}</span>
            <span className="rounded-[2px] border border-demo-primary px-2 py-0.5 font-demo-body text-xs font-semibold text-demo-primary">Demo</span>
          </div>
          <nav className="flex items-center gap-5">
            <Link to={`/demo/${slug}/tienda`} className={ENLACE}>Ver tienda</Link>
            <button type="button" onClick={salir} className={ENLACE}>Salir</button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:pt-14">
        {editando ? (
          <Formulario
            key={editando}
            inicial={enEdicion}
            categorias={categorias}
            onGuardar={guardarProducto}
            onCancelar={() => setEditando(null)}
            onEliminar={eliminar}
          />
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="font-demo-heading text-[clamp(2rem,5vw,3.2rem)] leading-tight tracking-tight text-demo-text">Productos</h1>
                <p className="mt-2 max-w-xl font-demo-body text-base leading-relaxed text-demo-muted">
                  Los cambios se guardan en este navegador y se ven al momento en la tienda. Es una demostración.
                </p>
              </div>
              <button type="button" onClick={() => setEditando('nuevo')} className={PRIMARIO}>Nuevo producto</button>
            </div>

            {aviso && <p className="mt-6 font-demo-body text-sm text-demo-primary" role="alert">{aviso}</p>}

            <ul className="mt-8 border-t border-demo-text/10">
              {lista.map(p => (
                <li key={p.id} className={`flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-demo-text/10 py-4 ${p.visible === false ? 'opacity-60' : ''}`}>
                  <img src={p.imagen} alt="" className="h-[4.5rem] w-14 shrink-0 bg-demo-surface object-cover" />
                  <div className="min-w-0 flex-1 basis-48">
                    <p className="font-demo-heading text-lg leading-snug tracking-tight text-demo-text">{p.nombre}</p>
                    <p className="mt-0.5 font-demo-body text-sm text-demo-muted">{nombreCategoria(p.categoria)} · {eur(p.precio)}</p>
                  </div>
                  <label className="flex items-center gap-2 font-demo-body text-sm text-demo-muted">
                    Stock
                    <input
                      key={`${p.id}-${p.stock}`}
                      className={`${CAMPO} w-20 py-1.5 text-center`}
                      inputMode="numeric"
                      placeholder="∞"
                      defaultValue={p.stock ?? ''}
                      onBlur={e => {
                        const v = e.target.value.trim()
                        const nuevo = v === '' ? null : Math.max(0, parseInt(v, 10) || 0)
                        if (nuevo !== (p.stock ?? null)) cambiar(p.id, { stock: nuevo })
                      }}
                      onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur() }}
                    />
                  </label>
                  <label className="flex items-center gap-2 font-demo-body text-sm text-demo-muted">
                    <input
                      type="checkbox"
                      checked={p.visible !== false}
                      onChange={e => cambiar(p.id, { visible: e.target.checked })}
                      className="h-5 w-5 accent-[var(--demo-primary)]"
                    />
                    Visible
                  </label>
                  <button type="button" onClick={() => setEditando(p.id)} className={`${SECUNDARIO} px-4 py-2 text-sm`}>Editar</button>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4 font-demo-body text-base">
              {restableciendo ? (
                <>
                  <span className="text-demo-muted">¿Restablecer todos los productos a los de la demo?</span>
                  <button type="button" onClick={restablecer} className="font-semibold text-demo-primary underline underline-offset-4">Sí, restablecer</button>
                  <button type="button" onClick={() => setRestableciendo(false)} className={ENLACE}>Cancelar</button>
                </>
              ) : (
                <button type="button" onClick={() => setRestableciendo(true)} className={ENLACE}>Restablecer datos de la demo</button>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
