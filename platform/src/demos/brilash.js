import logo from '../assets/brilash/logo.png'

const px = (id, w, h) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`

const WHATSAPP = 'https://wa.me/34600000000'

/* Demo privada de Insumos Brilash (insumos para profesionales de las pestañas).
   Se abre en /demo/brilash y no sale en el escaparate (ver demos/index.js).
   De momento solo tiene la portada, con la de pantalla completa de Laca como base. El resto de secciones se irán añadiendo una a una.
   Sin footer a propósito: aún no hay secciones a las que enlazar. */
export default {
  slug: 'brilash',
  name: 'Insumos Brilash',
  tagline: 'Insumos para pestañas',
  category: 'Insumos de pestañas',
  tier: 'custom',
  group: 'editorial',
  theme: {
    // Tema claro: la portada a pantalla completa usa "text" como velo oscuro sobre la foto
    colors: {
      bg:      '#FBF6F5',
      surface: '#F4E4E8',
      primary: '#D91E5B',
      accent:  '#F5387D',
      text:    '#1A1215',
      muted:   '#6F5F66',
    },
    fonts: {
      heading: {
        family: '"Playfair Display", Georgia, serif',
        google: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap',
      },
      body: {
        family: '"Hanken Grotesk", system-ui, sans-serif',
        google: 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&display=swap',
      },
    },
  },
  social: [
    { platform: 'instagram', href: 'https://instagram.com/insumosbrilash' },
    { platform: 'whatsapp',  href: WHATSAPP },
  ],
  sections: ['hero', 'catalogo', 'envios', 'contacto'],
  nav: {
    logo,
    initials: 'B',
    subtitle: 'Insumos para pestañas',
    cta: { label: 'Pedir por WhatsApp', href: WHATSAPP },
    // Barra de escritorio transparente sobre la foto, con enlaces centrados. En móvil la barra no cambia
    desktopOverlay: true,
    // Los enlaces de escritorio apuntan a secciones que aún no existen: no hacen nada hasta que se construyan
    desktopLinks: [
      { label: 'Catálogo',        href: '#catalogo' },
      { label: 'Envíos y pagos',  href: '#envios' },
      { label: 'Contacto',        href: '#contacto' },
    ],
    // Sin enlaces en móvil hasta que existan las secciones
    links: [],
  },

  hero: {
    layout: 'fullbleed-vivo',
    title: 'Insumos de pestañas',
    titleHighlight: 'para lashistas',
    titleUnderline: 'lashistas',
    description: 'Pestañas, pegamentos, pinzas y mucho más. Envíos a toda España y Europa. Pide por WhatsApp.',
    // Fotos provisionales de stock: se cambian por las del cliente. Se turnan en este orden
    images: [
      { src: px(5128317, 1800, 1200), alt: 'Pinzas y cepillo de pestañas sobre una bandeja' },
      { src: px(8558524, 1800, 1200), alt: 'Pestañas y bandejas de pestañas sobre fondo rosa' },
      { src: px(5128261, 1800, 1200), alt: 'Cajas de pestañas apiladas con su curvatura y grosor' },
      { src: px(5128089, 1800, 1200), alt: 'Tres pinzas curvas sobre mármol' },
    ],
    cta: { label: 'Pedir por WhatsApp', href: WHATSAPP },
    // #catalogo se activará cuando exista esa sección
    ctaSecondary: { label: 'Ver catálogo', href: '#catalogo' },
  },

  // Secciones provisionales, solo para hacer scroll. Se sustituyen una a una por las reales
  // Claro, negro y rosa suave: el reparto de fondos de la landing
  catalogo: { id: 'catalogo', title: 'Catálogo' },
  envios:   { id: 'envios',   title: 'Envíos y pagos', tone: 'negro' },
  contacto: { id: 'contacto', title: 'Contacto',       tone: 'rosa' },
}
