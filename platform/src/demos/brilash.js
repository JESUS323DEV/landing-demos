import logo from '../assets/brilash/logo.png'
import { legal } from './brilashLegal'
import { tienda } from './brilashProductos'

const px = (id, w, h) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`

const WHATSAPP = 'https://wa.me/34666271939'
const TIENDA = '/demo/brilash/tienda'

const REDES = [
  { platform: 'instagram', href: 'https://instagram.com/insumosbrilash' },
  { platform: 'tiktok',    href: 'https://tiktok.com/@insumosbrilash' },
  { platform: 'facebook',  href: 'https://facebook.com/insumosbrilash' },
]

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
  social: REDES,
  sections: ['hero', 'catalogo', 'nosotros', 'envios', 'faq', 'contacto'],
  nav: {
    logo,
    initials: 'B',
    subtitle: 'Insumos para pestañas',
    // Redes con sus colores originales, y sin botón en la barra
    socialColor: true,
    // Menú móvil propio: enlaces grandes con animación y las redes dentro
    mobileMenu: true,
    // En móvil: botón flotante de WhatsApp que abre el contacto en un modal (la sección Contacto se oculta ahí)
    contactoModal: true,
    // Carrito a la derecha de las redes en escritorio. Aún sin función; count es el número de productos
    cart: { count: 0 },
    // Barra de escritorio transparente sobre la foto, con enlaces centrados. En móvil la barra no cambia
    desktopOverlay: true,
    // Los enlaces de escritorio apuntan a secciones que aún no existen: no hacen nada hasta que se construyan
    desktopLinks: [
      { label: 'Catálogo',        href: '#catalogo' },
      { label: 'Nosotros',        href: '#nosotros' },
      { label: 'Envíos y pagos',  href: '#envios' },
      { label: 'Preguntas',       href: '#faq' },
      { label: 'Contacto',        href: '#contacto' },
    ],
    // Sin enlaces en móvil hasta que existan las secciones
    links: [],
  },

  legal,

  // Aviso de cookies: solo visual por ahora, la elección se guarda pero aún no conecta con nada
  cookies: {
    text: 'Usamos cookies propias para que la tienda funcione y, si lo aceptas, otras para mejorar tu experiencia.',
  },

  footer: {
    variant: 'editorial',
    text: 'Importadores directos de insumos para pestañas. Barcelona, España.',
  },

  hero: {
    layout: 'fullbleed-vivo',
    title: 'Insumos de pestañas',
    titleHighlight: 'para lashistas',
    titleUnderline: 'lashistas',
    description: 'Pestañas, pegamentos, pinzas y mucho más. Envíos a toda España y Europa.',
    // Fotos provisionales de stock: se cambian por las del cliente. Se turnan en este orden
    images: [
      { src: px(5128317, 1800, 1200), alt: 'Pinzas y cepillo de pestañas sobre una bandeja' },
      { src: px(8558524, 1800, 1200), alt: 'Pestañas y bandejas de pestañas sobre fondo rosa' },
      { src: px(5128261, 1800, 1200), alt: 'Cajas de pestañas apiladas con su curvatura y grosor' },
      { src: px(5128089, 1800, 1200), alt: 'Tres pinzas curvas sobre mármol' },
    ],
    cta: { label: 'Ver catálogo', href: '#catalogo' },
    ctaSecondary: { label: 'Contacto', href: '#contacto' },
  },

  // Secciones provisionales, solo para hacer scroll. Se sustituyen una a una por las reales
  // Quiénes somos: frases grandes escalonadas. Textos de demo, editables
  nosotros: {
    id: 'nosotros',
    label: 'Quiénes somos',
    statements: [
      { text: 'Somos Insumos Brilash, un emprendimiento que ofrece materiales para profesionales de las extensiones de pestañas.', underline: 'Insumos Brilash' },
      { text: 'Seguimos creciendo y aprendiendo, con atención personalizada y envíos a diferentes destinos.', underline: 'aprendiendo' },
    ],
    text: 'Acompañamos a quienes empiezan y a quienes ya viven de ello.\nDesde Barcelona, queremos llegar cada vez más lejos.',
    link: { label: 'Ver catálogo', href: '#catalogo' },
  },

  // Envíos y pagos: un párrafo editorial sobre fondo negro. Las palabras entre *asteriscos* van en cursiva. Textos de demo, editables
  envios: {
    id: 'envios',
    title: 'Envíos y pagos',
    blocks: [
      { label: 'Envíos', text: '*A domicilio* en Barcelona. Por *Correos* a toda España y Europa. Con *contrareembolso* pagas en efectivo cuando lo recibes.' },
      { label: 'Pagos',  text: 'Con *tarjeta*, a través de *Vinted* o *Wallapop*. También por *PayPal*, *Bizum* o en *efectivo*.' },
    ],
    image: { src: px(5128089, 720, 960), alt: 'Tres pinzas curvas sobre mármol' },
    closing: '¿Eres lashista principiante? Aquí tienes todo lo que necesitas.',
  },

  tienda: { ...tienda, whatsapp: WHATSAPP },

  // Acceso de demostración al panel de la tienda (sin seguridad real: solo para enseñar la demo)
  panel: { usuario: 'demo', clave: 'demo' },

  // Resumen de la tienda en la portada: 6 productos y un botón al catálogo completo
  catalogo: {
    id: 'catalogo',
    title: 'Los más vendidos',
    productos: [1, 3, 7, 8, 14, 15].map(id => tienda.productos.find(p => p.id === id)),
    packs: { title: 'Packs', productos: [20, 21, 22].map(id => tienda.productos.find(p => p.id === id)) },
    categorias: tienda.categorias,
    cta: { label: 'Ver catálogo completo', href: TIENDA },
  },

  faq: {
    id: 'faq',
    title: 'Preguntas frecuentes',
    items: [
      { q: '¿Vendéis solo al por mayor?', a: 'No. Vendemos al por mayor y también al por menor, para que puedas empezar con lo que necesites.' },
      { q: '¿Hacéis envíos fuera de España?', a: 'Sí. Enviamos a toda España y a Europa por Correos, y a domicilio en Barcelona.' },
      { q: '¿Puedo pagar contra reembolso?', a: 'Sí. Con contrareembolso pagas en efectivo cuando recibes el pedido. También aceptamos tarjeta, PayPal, Bizum y efectivo.' },
      { q: '¿Cuánto tarda en llegar mi pedido?', a: 'Depende del destino. Escríbenos con tu código postal y te decimos el plazo estimado.' },
      { q: 'Soy principiante, ¿qué necesito para empezar?', a: 'Con unas buenas pinzas, pegamento y pestañas de prueba ya puedes practicar. Cuéntanos qué técnica quieres aprender y te recomendamos.' },
    ],
  },

  contacto: {
    id: 'contacto',
    modalMovil: true,
    title: '¿Necesitas ayuda con tu pedido?',
    text: 'Te asesoramos con los productos y con las cantidades al por mayor. Escríbenos.',
    socialText: 'Puedes contactarnos por redes',
    social: REDES,
    form: {
      whatsapp: WHATSAPP,
      title: 'O por WhatsApp',
      fields: { name: 'Tu nombre', message: 'Tu mensaje',
        messagePlaceholder: 'Ej.: Quiero hacer un pedido al por mayor de pestañas curva C.' },
      button: 'Enviar por WhatsApp',
      note: 'Se abrirá WhatsApp con tu mensaje ya escrito.',
      sent: 'Listo, revisa WhatsApp y pulsa enviar.',
    },
  },
}
