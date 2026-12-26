import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCarrito } from '../lib/carrito'
import { SocialLinks, SocialIcon } from './SocialIcons'
import ContactoModal from './ContactoModal'

function IconoCarrito({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  )
}

// enPortada: false cuando la barra se pinta en otra página (la tienda): va sólida desde el principio, el botón del carrito
// se ve siempre y los enlaces a secciones vuelven a la portada y bajan hasta ellas
// activo: enlace que se marca como actual (por ejemplo '#catalogo' en la tienda), en vez del que detecta el scroll
export default function Navbar({ demo, enPortada = true, activo }) {
  const [scrolledRaw, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [contactoAbierto, setContactoAbierto] = useState(false)
  const [quieto, setQuieto] = useState(false) // sin scroll desde hace un rato: el botón de WhatsApp se atenúa
  const [pastHeroRaw, setPastHero] = useState(false)
  const scrolled = scrolledRaw || !enPortada
  const pastHero = pastHeroRaw || !enPortada
  const navigate = useNavigate()
  const carrito = useCarrito()
  const portada = `/demo/${demo.slug}`
  // Props de un enlace: en la portada, los anclas funcionan solos. Fuera, o si va a otra página (empieza por /), se navega con el router
  const ir = href => {
    const interno = href.startsWith('/')
    if (!interno && enPortada) return { href }
    return {
      href: interno ? href : portada + href,
      onClick: e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        setOpen(false)
        navigate(interno ? href : portada, interno ? undefined : { state: { ancla: href } })
      },
    }
  }
  const transparent = demo.nav?.transparent ?? false
  const heroDark    = demo.hero?.dark ?? false
  // nav.desktopOverlay: solo en escritorio, la barra es transparente sobre la foto de la portada, con enlaces centrados
  // (nav.desktopLinks, si existen) que se subrayan al pasar el ratón y en la sección donde estás. En móvil no cambia nada
  const desktopOpt   = demo.nav?.desktopOverlay ?? false
  const desktopLinks = demo.nav?.desktopLinks ?? demo.nav.links
  const [activeHref, setActiveHref] = useState(null)
  // nav.mobileMenu: menú móvil propio (pantalla completa con los enlaces de desktopLinks y las redes dentro).
  // Sin esta opción, el menú móvil de siempre
  const mobileMenu = demo.nav?.mobileMenu ?? false
  // nav.contactoModal: en móvil (por debajo de lg) los enlaces a #contacto abren el modal de contacto, y hay un botón flotante de WhatsApp
  const contactoModal = (demo.nav?.contactoModal ?? false) && !!demo.contacto
  const cerrarContacto = useCallback(() => setContactoAbierto(false), [])

  useEffect(() => {
    if (!contactoModal) return
    let t
    const reposo = () => {
      setQuieto(false)
      clearTimeout(t)
      t = setTimeout(() => setQuieto(true), 1800)
    }
    reposo()
    window.addEventListener('scroll', reposo, { passive: true })
    return () => {
      clearTimeout(t)
      window.removeEventListener('scroll', reposo)
    }
  }, [contactoModal])

  useEffect(() => {
    if (!contactoModal) return
    const destinos = ['#contacto', `${portada}#contacto`]
    const onClick = e => {
      const a = e.target.closest?.('a')
      if (!a || !destinos.includes(a.getAttribute('href')) || window.innerWidth >= 1024) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
      e.preventDefault()
      e.stopPropagation()
      setOpen(false)
      setContactoAbierto(true)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [contactoModal, portada])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      setPastHero(window.scrollY > window.innerHeight * 0.7)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menú móvil propio abierto: sin scroll de fondo, se cierra con Escape y al pasar a escritorio
  useEffect(() => {
    if (!mobileMenu || !open) return
    document.body.style.overflow = 'hidden'
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => { if (mq.matches) setOpen(false) }
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onChange)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onChange)
    }
  }, [mobileMenu, open])

  // Sección activa: la que cruza la franja central de la pantalla. Solo enlaces a secciones que existen
  useEffect(() => {
    if (!desktopOpt) return
    const els = desktopLinks
      .filter(l => l.href.startsWith('#'))
      .map(l => document.querySelector(l.href))
      .filter(Boolean)
    if (!els.length) return
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveHref(`#${e.target.id}`) }),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [desktopOpt, demo])

  const overlayActive = transparent && !scrolled
  const deskOverlay   = desktopOpt && !scrolled

  const navBg = transparent
    ? scrolled
      ? 'bg-demo-bg/95 backdrop-blur-md shadow-sm'
      : heroDark ? 'bg-demo-accent backdrop-blur-sm' : 'bg-transparent'
    : 'bg-demo-bg/95 backdrop-blur-md border-b border-demo-primary/10' + (deskOverlay ? (mobileMenu ? ' lg:bg-transparent lg:backdrop-blur-none lg:border-transparent' : ' md:bg-transparent md:backdrop-blur-none md:border-transparent') : '')

  const textColor  = (overlayActive ? 'text-white'    : 'text-demo-text') + (deskOverlay ? (mobileMenu ? ' lg:text-white' : ' md:text-white') : '')
  const mutedColor = overlayActive ? 'text-white/70' : 'text-demo-muted'
  const hamBg      = overlayActive ? 'bg-white'      : 'bg-demo-text'

  // Enlaces de escritorio: con desktopOverlay llevan subrayado animado y el de la sección activa se marca
  const linkClass = href => {
    if (!desktopOpt) return `${mutedColor} hover:text-demo-primary`
    const on = (activo ?? activeHref) === href
    const color = deskOverlay ? (on ? 'text-white' : 'text-white/75 hover:text-white') : (on ? 'text-demo-text' : 'text-demo-muted hover:text-demo-text')
    const line = 'relative after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-300'
    return `${color} ${line} ${on ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`
  }

  const cartCount = carrito?.count ?? demo.nav?.cart?.count ?? 0

  return (
    <>
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="relative max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">

        {/* Logo: con nav.logo (imagen) se enseña el logo; si no, las iniciales en un círculo */}
        <div className="flex min-w-0 items-center gap-2.5">
          {demo.nav?.logo ? (
            <a {...ir('#hero')} aria-label={demo.name} className="flex-shrink-0">
              <img src={demo.nav.logo} alt="" className="h-11 w-11 rounded-full" />
            </a>
          ) : (
            <a {...ir('#hero')} aria-label={demo.name} className="w-9 h-9 rounded-full bg-demo-primary flex items-center justify-center flex-shrink-0">
              <span className="font-demo-heading text-demo-bg text-sm font-bold leading-none">
                {demo.nav?.initials ?? demo.name.slice(0, 2).toUpperCase()}
              </span>
            </a>
          )}
          <a {...ir('#hero')} className={`truncate font-demo-heading leading-tight tracking-wide ${demo.nav?.logo ? 'text-lg font-semibold' : 'text-sm'} ${textColor}`}>{demo.name}</a>
        </div>

        {/* Desktop links */}
        <ul className={`hidden ${mobileMenu ? 'lg:flex' : 'md:flex'} items-center gap-8${desktopOpt ? (mobileMenu ? ' lg:absolute lg:left-1/2 lg:-translate-x-1/2' : ' md:absolute md:left-1/2 md:-translate-x-1/2') : ''}`}>
          {desktopLinks.map(link => (
            <li key={link.href}>
              <a {...ir(link.href)} className={`text-sm font-demo-body tracking-wide transition-colors ${linkClass(link.href)}`}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop: redes sociales + carrito (nav.cart) + CTA */}
        <div className={`hidden ${mobileMenu ? 'lg:flex' : 'md:flex'} items-center gap-3`}>
          <SocialLinks social={demo.social} size="sm" light={overlayActive || deskOverlay} color={demo.nav?.socialColor} />
          {demo.nav?.cart && (
            <>
              <span aria-hidden="true" className={`h-5 w-px transition-colors ${deskOverlay ? 'bg-white/35' : 'bg-demo-text/25'}`} />
              {/* Con tienda, abre el carrito y el contador sale de él. Sin tienda, el contador sale de nav.cart.count */}
              <button
                type="button"
                onClick={carrito?.abrir}
                aria-label="Carrito"
                className={`relative flex h-8 w-8 items-center justify-center transition-transform hover:scale-110 ${deskOverlay ? 'text-white' : 'text-demo-text'}`}
              >
                <IconoCarrito className="h-[1.3rem] w-[1.3rem]" />
                {cartCount > 0 && (
                  <span key={cartCount} className="rebote absolute -right-1 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-demo-accent px-1 font-demo-body text-[0.65rem] font-semibold leading-none text-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </>
          )}
          {demo.nav?.cta && (
            <a
              href={demo.nav.cta.href}
              className="font-demo-body text-xs font-semibold px-5 py-2.5 rounded-full bg-demo-primary text-demo-bg hover:opacity-90 transition-opacity tracking-wide"
            >
              {demo.nav.cta.label}
            </a>
          )}
        </div>

        {/* Móvil: las redes sociales y, a su derecha, el botón del menú */}
        <div className={`${mobileMenu ? 'lg:hidden' : 'md:hidden'} flex flex-shrink-0 items-center gap-1`}>
          {!mobileMenu && <SocialLinks social={demo.social?.filter(s => ['instagram', 'tiktok', 'facebook'].includes(s.platform))} size="sm" muted={!overlayActive} light={overlayActive} color={demo.nav?.socialColor} />}
          <button onClick={() => setOpen(o => !o)} className="p-2 flex flex-col gap-1.5" aria-label="Menu" aria-expanded={open}>
            <span className={`block h-0.5 w-6 transition-transform duration-200 ${hamBg} ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-6 transition-opacity duration-200 ${hamBg} ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 transition-transform duration-200 ${hamBg} ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* Menú móvil propio (nav.mobileMenu): pantalla completa, enlaces grandes que entran uno a uno y redes abajo */}
      {mobileMenu && (
        <div
          aria-hidden={!open}
          className={`lg:hidden fixed inset-x-0 top-16 z-40 flex h-[calc(100svh-4rem)] flex-col overflow-y-auto bg-demo-bg transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}
        >
          <ul className="px-6 pt-4">
            {desktopLinks.map((link, i) => {
              const on = (activo ?? activeHref) === link.href
              return (
                <li
                  key={link.href}
                  className={`border-b border-demo-text/10 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                  style={{ transitionDelay: open ? `${150 + i * 70}ms` : '0ms' }}
                >
                  <a
                    onClick={() => setOpen(false)}
                    {...ir(link.href)}
                    className={`group flex items-baseline justify-between py-5 font-demo-heading text-[clamp(1.9rem,8.5vw,2.6rem)] leading-tight tracking-tight ${on ? 'italic text-demo-primary' : 'text-demo-text'}`}
                  >
                    {link.label}
                    <span aria-hidden="true" className="font-demo-body text-xl text-demo-text/30 transition-transform duration-300 group-active:translate-x-1">→</span>
                  </a>
                </li>
              )
            })}
          </ul>

          {demo.social?.length > 0 && (
            <div
              className={`mt-auto px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-10 transition-opacity duration-500 ease-out motion-reduce:transition-none ${open ? 'opacity-100' : 'opacity-0'}`}
              style={{ transitionDelay: open ? `${150 + desktopLinks.length * 70 + 60}ms` : '0ms' }}
            >
              <p className="mb-4 font-demo-body text-sm text-demo-muted">Síguenos</p>
              <SocialLinks social={demo.social} size="md" muted color={demo.nav?.socialColor} />
            </div>
          )}
        </div>
      )}

      {/* Mobile menu */}
      {!mobileMenu && open && (
        <div className="md:hidden fixed top-16 left-0 right-0 h-[calc(100vh-4rem)] bg-demo-bg overflow-y-auto z-40">
          <ul className="px-5 py-8 flex flex-col gap-6">
            {demo.nav.links.map(link => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="text-demo-text text-base font-demo-body">
                  {link.label}
                </a>
              </li>
            ))}
            {demo.nav?.cta && (
              <li>
                <a
                  href={demo.nav.cta.href}
                  onClick={() => setOpen(false)}
                  className="block w-full text-center font-demo-body text-sm font-semibold px-5 py-3 rounded-full bg-demo-primary text-demo-bg"
                >
                  {demo.nav.cta.label}
                </a>
              </li>
            )}
            {demo.social?.length > 0 && (
              <li className="pt-2 border-t border-demo-primary/10">
                <SocialLinks social={demo.social} size="md" muted color={demo.nav?.socialColor} />
              </li>
            )}
          </ul>
        </div>
      )}
    </nav>

    {/* Botón flotante del carrito (nav.cart), solo en móvil: aparece al pasar la portada y se esconde con el menú abierto.
        Va fuera del <nav>, porque su desenfoque de fondo haría que "fixed" se midiera contra la barra */}
    {demo.nav?.cart && (
      <button
        type="button"
        onClick={carrito?.abrir}
        aria-label="Carrito"
        tabIndex={pastHero && !open ? 0 : -1}
        className={`${mobileMenu ? 'lg:hidden' : 'md:hidden'} fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full bg-demo-text text-white shadow-[0_10px_28px_-8px_rgba(0,0,0,0.45)] transition-[opacity,transform] duration-500 ease-out active:scale-95 motion-reduce:transition-none ${pastHero && !open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
      >
        <IconoCarrito className="h-6 w-6" />
        {cartCount > 0 && (
          <span
            key={cartCount}
            className="rebote absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-demo-accent px-1.5 font-demo-body text-[0.7rem] font-semibold leading-none text-white"
          >
            {cartCount}
          </span>
        )}
      </button>
    )}

    {/* Botón flotante de WhatsApp (nav.contactoModal), solo en móvil: va encima del carrito, aparece a la vez y abre el modal de contacto */}
    {contactoModal && (
      <>
        <button
          type="button"
          onClick={() => setContactoAbierto(true)}
          aria-label="Contactar por WhatsApp"
          tabIndex={pastHero && !open ? 0 : -1}
          className={`${mobileMenu ? 'lg:hidden' : 'md:hidden'} fixed right-5 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+3.25rem+0.75rem)] z-30 flex h-[2.75rem] w-[2.75rem] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-8px_rgba(0,0,0,0.45)] transition-[opacity,transform] duration-500 ease-out active:scale-95 motion-reduce:transition-none ${pastHero && !open ? `translate-y-0 ${quieto ? 'opacity-50' : 'opacity-100'}` : 'pointer-events-none translate-y-4 opacity-0'}`}
        >
          <SocialIcon platform="whatsapp" className="h-6 w-6" />
        </button>
        <ContactoModal demo={demo} abierto={contactoAbierto} onCerrar={cerrarContacto} />
      </>
    )}
    </>
  )
}
