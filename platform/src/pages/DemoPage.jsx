import { useLayoutEffect, useMemo } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import { getDemoBySlug } from '../demos'
import { applyTheme, resetTheme } from '../lib/applyTheme'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import DemoPager from '../components/DemoPager'
import DemoHomeButton from '../components/DemoHomeButton'
import { CarritoProvider } from '../lib/carrito'
import { catalogoEfectivo } from '../lib/catalogo'
import {
  HeroSection,
  AboutSection,
  ServicesSection,
  MenuTabsSection,
  GallerySection,
  DeliverySection,
  ReviewsSection,
  CTASection,
  ContactSection,
  RecipesSection,
  OrderFormSection,
  PlaceholderSection,
  NosotrosSection,
  EnviosPagosSection,
  FaqSection,
  ContactoSection,
  DestacadosSection,
} from '../sections'

const SECTION_MAP = {
  hero:     HeroSection,
  about:    AboutSection,
  services: ServicesSection,
  menu:     MenuTabsSection,
  gallery:  GallerySection,
  delivery: DeliverySection,
  reviews:  ReviewsSection,
  cta:      CTASection,
  contact:  ContactSection,
  recipes:  RecipesSection,
  order:    OrderFormSection,
  nosotros: NosotrosSection,
  envios:   EnviosPagosSection,
  // Secciones provisionales (solo para hacer scroll mientras se construye la landing de una demo)
  catalogo: DestacadosSection,
  faq:      FaqSection,
  contacto: ContactoSection,
}

export default function DemoPage() {
  const { slug } = useParams()
  const demo = useMemo(() => catalogoEfectivo(getDemoBySlug(slug)), [slug])
  const { state } = useLocation()

  // Cada demo se abre desde arriba, aunque vengas de una portada con scroll
  useLayoutEffect(() => {
    // Si llegas desde otra página (por ejemplo un texto legal) con una sección elegida, baja hasta ella
    const destino = state?.ancla ? document.querySelector(state.ancla) : null
    if (destino) destino.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [slug, state])

  useLayoutEffect(() => {
    if (!demo) return
    applyTheme(demo.theme)
    return () => resetTheme()
  }, [demo])

  if (!demo) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white gap-4">
        <p className="text-7xl font-bold text-gray-700">404</p>
        <p className="text-gray-400">Demo <code className="text-gray-300">{slug}</code> no encontrada.</p>
        <Link to="/" className="text-sm text-blue-400 hover:underline mt-2">Volver al inicio</Link>
      </div>
    )
  }

  return (
    <CarritoProvider demo={demo}>
    <div className="bg-demo-bg">
      <Navbar demo={demo} />
      {demo.sections.map(key => {
        const Section = SECTION_MAP[key]
        if (!Section || !demo[key]) return null
        return <Section key={key} config={demo[key]} />
      })}
      <Footer demo={demo} />
      <DemoPager demo={demo} />
      <DemoHomeButton slug={demo.slug} />
    </div>
    </CarritoProvider>
  )
}
