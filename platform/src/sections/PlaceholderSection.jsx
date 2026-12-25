/* ── Sección provisional: solo sirve para tener altura y poder hacer scroll mientras se construye la landing ──
   Lleva el id que le toca para que funcionen los enlaces de la barra. Se sustituye por la sección real.
   También sirve para probar el reparto de colores: texto casi negro y rosa solo en los acentos (precio, enlace).
   config: id, title, tone ('claro' por defecto | 'rosa' | 'negro') */
const LOREM = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
]

// El rosa vivo del logo solo se usa sobre negro; en fondos claros, el rosa más oscuro (primary), que contrasta mejor
const TONES = {
  claro: { section: 'bg-demo-bg',      title: 'text-demo-text', text: 'text-demo-muted',  accent: 'text-demo-primary', block: 'bg-demo-text/10' },
  rosa:  { section: 'bg-demo-surface', title: 'text-demo-text', text: 'text-demo-muted',  accent: 'text-demo-primary', block: 'bg-demo-text/10' },
  negro: { section: 'bg-demo-text',    title: 'text-demo-bg',   text: 'text-demo-bg/70',  accent: 'text-demo-accent',  block: 'bg-white/10' },
}

export default function PlaceholderSection({ config }) {
  const t = TONES[config.tone] ?? TONES.claro

  return (
    <section id={config.id} className={`min-h-[100svh] py-24 md:py-32 ${t.section}`}>
      <div className="mx-auto max-w-6xl px-5">
        <h2 className={`font-demo-heading text-4xl md:text-6xl ${t.title}`}>{config.title}</h2>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-5">
            {LOREM.map((p, i) => (
              <p key={i} className={`font-demo-body text-base leading-relaxed md:text-lg ${t.text}`}>{p}</p>
            ))}
            {/* Acentos de ejemplo: así se ve el rosa en un precio y en un enlace */}
            <div className="flex items-baseline gap-6">
              <span className={`font-demo-heading text-3xl ${t.accent}`}>00,00 €</span>
              <a href={`#${config.id}`} className={`font-demo-body text-sm font-semibold underline underline-offset-4 ${t.accent}`}>Ver más</a>
            </div>
          </div>
          <div className={`aspect-[4/3] rounded-2xl ${t.block}`} />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[0, 1, 2, 3].map(i => (
            <div key={i} className={`aspect-square rounded-2xl ${t.block}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
