import { useState } from 'react'
import Reveal from '../components/Reveal'
import { SocialLinks } from '../components/SocialIcons'

/* ── Contacto para dudas: texto a la izquierda y formulario pequeño a la derecha ──
   Va justo debajo de las preguntas frecuentes, separado por una línea fina. El formulario no usa servidor:
   al enviar abre WhatsApp con el mensaje ya escrito. Campos con caja completa y la etiqueta fija encima.
   config: id, title, text, socialText (opcional, encima de los iconos), social[{ platform, href }] (iconos con colores originales), form { whatsapp, title (opcional, subtítulo encima del formulario), fields{ name, message, messagePlaceholder (opcional) }, button, note, sent }
   form.whatsapp: enlace base de WhatsApp (https://wa.me/número) */

const CAMPO =
  'w-full rounded-[2px] border border-demo-text/25 bg-white/60 px-3 py-2.5 font-demo-body text-base text-demo-text ' +
  'placeholder:text-demo-muted/60 transition-colors focus:border-demo-primary focus:outline-none focus:ring-0'

function Formulario({ f }) {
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
    <form onSubmit={enviar} className="flex max-w-md flex-col gap-6 md:ml-auto md:w-full">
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

export default function ContactoSection({ config }) {
  return (
    <section id={config.id} className="bg-demo-bg pb-28 md:pb-40">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-16 border-t border-demo-text/15 pt-20 md:grid-cols-2 md:gap-24 md:pt-28">
          <Reveal>
            <h2 className="font-demo-heading text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.08] tracking-tight text-demo-text">
              {config.title}
            </h2>
            {config.text && (
              <p className="mt-8 max-w-md font-demo-body text-base leading-relaxed text-demo-muted md:text-lg">{config.text}</p>
            )}
            {config.social?.length > 0 && (
              <div className="mt-8">
                {config.socialText && <p className="mb-3 font-demo-body text-base text-demo-muted">{config.socialText}</p>}
                <SocialLinks social={config.social} size="md" color />
              </div>
            )}
          </Reveal>
          <Reveal delay={150}>
            <Formulario f={config.form} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
