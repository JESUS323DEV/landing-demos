/* ── Sección provisional: solo sirve para tener altura y poder hacer scroll mientras se construye la landing ──
   Lleva el id que le toca para que funcionen los enlaces de la barra. Se sustituye por la sección real.
   config: id, title, dark (fondo alternativo) */
const LOREM = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
]

export default function PlaceholderSection({ config }) {
  return (
    <section id={config.id} className={`min-h-[100svh] py-24 md:py-32 ${config.dark ? 'bg-demo-surface' : 'bg-demo-bg'}`}>
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-demo-heading text-demo-text text-4xl md:text-6xl">{config.title}</h2>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-5">
            {LOREM.map((p, i) => (
              <p key={i} className="font-demo-body text-demo-muted text-base leading-relaxed md:text-lg">{p}</p>
            ))}
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-demo-text/10" />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[0, 1, 2, 3].map(i => (
            <div key={i} className="aspect-square rounded-2xl bg-demo-text/10" />
          ))}
        </div>
      </div>
    </section>
  )
}
