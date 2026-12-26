import Reveal from '../components/Reveal'
import { SocialLinks } from '../components/SocialIcons'
import FormularioContacto from '../components/FormularioContacto'

/* ── Contacto para dudas: texto a la izquierda y formulario pequeño a la derecha ──
   Va justo debajo de las preguntas frecuentes, separado por una línea fina. El formulario no usa servidor:
   al enviar abre WhatsApp con el mensaje ya escrito. Campos con caja completa y la etiqueta fija encima.
   modalMovil: true la oculta por debajo de lg (en móvil se abre en un modal desde el botón flotante de la barra).
   config: id, title, modalMovil, text, socialText (opcional, encima de los iconos), social[{ platform, href }] (iconos con colores originales), form { whatsapp, title (opcional, subtítulo encima del formulario), fields{ name, message, messagePlaceholder (opcional) }, button, note, sent }
   form.whatsapp: enlace base de WhatsApp (https://wa.me/número) */

export default function ContactoSection({ config }) {
  return (
    <section id={config.id} className={`bg-demo-bg pb-28 md:pb-40 ${config.modalMovil ? 'max-lg:hidden' : ''}`}>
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
            <FormularioContacto f={config.form} className="md:ml-auto md:w-full" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
