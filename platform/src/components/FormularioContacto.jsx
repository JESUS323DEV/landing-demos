import { useState } from 'react'

/* Formulario de contacto sin servidor: al enviar abre WhatsApp con el mensaje ya escrito.
   Lo usan la sección Contacto y el modal de contacto del móvil.
   f: { whatsapp (enlace base https://wa.me/número), title (opcional), fields{ name, message, messagePlaceholder (opcional) }, button, note, sent } */

const CAMPO =
  'w-full rounded-[2px] border border-demo-text/25 bg-white/60 px-3 py-2.5 font-demo-body text-base text-demo-text ' +
  'placeholder:text-demo-muted/60 transition-colors focus:border-demo-primary focus:outline-none focus:ring-0'

export default function FormularioContacto({ f, className = '' }) {
  const [nombre, setNombre] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [abierto, setAbierto] = useState(false)

  const enviar = (e) => {
    e.preventDefault()
    const texto = `Hola, soy ${nombre.trim()}. ${mensaje.trim()}`
    window.open(`${f.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener')
    setAbierto(true)
  }

  return (
    <form onSubmit={enviar} className={`flex max-w-md flex-col gap-6 ${className}`}>
      {f.title && <p className="font-demo-body text-base text-demo-muted">{f.title}</p>}
      <label className="block">
        <span className="mb-1.5 block font-demo-body text-sm text-demo-muted">{f.fields.name}</span>
        <input
          type="text"
          required
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          autoComplete="name"
          className={CAMPO}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block font-demo-body text-sm text-demo-muted">{f.fields.message}</span>
        <textarea
          required
          rows={4}
          placeholder={f.fields.messagePlaceholder}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className={`${CAMPO} resize-none`}
        />
      </label>
      <div>
        <button
          type="submit"
          className="rounded-full bg-demo-primary px-8 py-3.5 font-demo-body text-base font-semibold text-white transition hover:brightness-90"
        >
          {f.button}
        </button>
        <p className="mt-4 font-demo-body text-sm text-demo-muted" aria-live="polite">
          {abierto ? f.sent : f.note}
        </p>
      </div>
    </form>
  )
}
