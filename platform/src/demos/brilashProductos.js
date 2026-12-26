/* Productos de ejemplo de la tienda de Brilash. Datos inventados: se sustituirán por los reales del cliente.
   stock: unidades disponibles (null = sin límite). visible: false oculta el producto.
   detalle: párrafos de la ficha del producto (si falta, se usa descripcion).
   precio: al por menor. mayor: { desde, precio } es el precio unitario a partir de esa cantidad.
   Las fotos son de stock (Pexels), una distinta por producto y de la misma familia, sin ser exactas: se cambiarán por las reales. */

const px = (id, w, h) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`

const foto = id => px(id, 800, 1000)

const p = (id, categoria, nombre, precio, mayor, descripcion, imagen, detalle) => ({
  id, categoria, nombre, precio, mayor, descripcion, detalle,
  imagen: foto(imagen),
  alt: nombre,
})

export const tienda = {
  title: 'Catálogo',
  intro: 'Pestañas, pegamentos, pinzas y todo lo que necesitas para trabajar. Precio al por mayor desde 10 unidades.',
  categorias: [
    { id: 'pestanas',   label: 'Pestañas' },
    { id: 'pegamentos', label: 'Pegamentos' },
    { id: 'pinzas',     label: 'Pinzas' },
    { id: 'accesorios', label: 'Accesorios' },
    { id: 'packs',      label: 'Packs' },
  ],
  productos: [
    p(1,  'pestanas', 'Pestañas clásicas curva C, 0,15 mm', 9.9,  { desde: 10, precio: 7.9 },  'Bandeja de 16 filas con largos mezclados de 8 a 14 mm.', 5128261, ['Pestañas para la técnica clásica, una por una. La curva C es la más natural: levanta la pestaña sin abrirla demasiado y deja un acabado discreto y limpio.', 'Bandeja de 16 filas con largos mezclados de 8 a 14 mm y grosor de 0,15 mm. Fibra suave y ligera, de negro intenso.']),
    p(2,  'pestanas', 'Pestañas clásicas curva D, 0,15 mm', 9.9,  { desde: 10, precio: 7.9 },  'Rizo más abierto, para un efecto más marcado.', 7755523, ['La curva D tiene el rizo más cerrado y abre más la mirada. Da un efecto más marcado y muñeca, perfecto para quien busca un set llamativo.', 'Bandeja de 16 filas con largos mezclados de 8 a 14 mm y grosor de 0,15 mm. Fibra suave, ligera y de negro intenso.']),
    p(3,  'pestanas', 'Abanicos de volumen ruso 2D a 6D',   14.5, { desde: 10, precio: 11.5 }, 'Abanicos prehechos, listos para aplicar.', 7755524, ['Abanicos prehechos de 2D a 6D, con la base fina y estable. Ahorran tiempo en los sets de volumen ruso y dan un resultado uniforme.', 'Se toman directamente con la pinza de volumen y se aplican sin tener que formar cada abanico a mano.']),
    p(4,  'pestanas', 'Pestañas mega volumen 0,07 mm',      12.9, { desde: 10, precio: 10.2 }, 'Fibra ligera para sets voluminosos sin peso.', 8558524, ['Fibra de 0,07 mm, muy fina y ligera, para sets de mucho volumen sin cargar la pestaña natural.', 'Pensadas para abanicos de 8D o más. Son suaves, mantienen bien el rizo y se ven esponjosas sin pesar.']),
    p(5,  'pestanas', 'Pestañas efecto gato',               11.9, { desde: 10, precio: 9.5 },  'Largos de 7 a 13 mm que alargan el extremo del ojo.', 8558536, ['Largos mezclados de 7 a 13 mm que van de menos a más hacia el extremo del ojo, para alargar la mirada con el efecto gato.', 'Se colocan siguiendo el mapa de largos, y la mirada queda estilizada sin recargar el centro del ojo.']),

    p(7,  'pegamentos', 'Pegamento extra fuerte, 5 ml',          14.9, { desde: 10, precio: 11.9 }, 'Seca en 1 o 2 segundos y aguanta hasta 6 semanas.', 11966581, ['Adhesivo de alta retención que seca en 1 o 2 segundos y aguanta hasta 6 semanas con un buen cuidado.', 'Funciona mejor con una humedad de entre el 45 y el 60 % y una temperatura de 20 a 25 grados. Una vez abierto, consérvalo bien cerrado y lejos del calor.']),
    p(8,  'pegamentos', 'Pegamento de secado rápido, 5 ml',      16.9, { desde: 10, precio: 13.5 }, 'Pensado para volumen: seca en 1 segundo.', 4721532, ['Seca en 1 segundo, pensado para volumen, donde se colocan muchos abanicos seguidos.', 'Pide pulso firme y buena ventilación: con un secado tan rápido hay menos tiempo para corregir.']),
    p(9,  'pegamentos', 'Pegamento para piel sensible, 5 ml',    15.9, { desde: 10, precio: 12.7 }, 'Baja emisión de vapores y menos irritación.', 5128264, ['Fórmula de baja emisión de vapores, pensada para clientas con ojos sensibles o a las que les lloran con el pegamento normal.', 'Seca algo más despacio, en 2 o 3 segundos, y da más margen para colocar cada pestaña.']),
    p(10, 'pegamentos', 'Removedor en crema, 15 g',               7.5, { desde: 10, precio: 5.9 },  'Disuelve el pegamento sin tocar la piel.', 3373728, ['Crema para disolver el adhesivo y retirar las extensiones sin tirar de la pestaña natural.', 'Se aplica con un microcepillo, se deja actuar unos minutos y se retira con suavidad. Evita el contacto con los ojos.']),

    p(11, 'pinzas', 'Pinza recta de aislamiento',       8.9,  { desde: 10, precio: 6.9 },  'Acero inoxidable, punta precisa para separar cada pestaña.', 5128316, ['Pinza de acero inoxidable con la punta recta y muy precisa, para aislar cada pestaña natural.', 'Cierra en el punto exacto y agarra sin resbalar. Es la base de cualquier set clásico.']),
    p(12, 'pinzas', 'Pinza curva de volumen',           9.9,  { desde: 10, precio: 7.9 },  'Para tomar y colocar abanicos con control.', 7755650, ['Pinza curva para tomar y colocar abanicos con control.', 'La curvatura facilita el ángulo de trabajo y reduce el cansancio de la mano en sesiones largas.']),
    p(13, 'pinzas', 'Pinza de punta fina para detalle', 8.5,  { desde: 10, precio: 6.6 },  'Ideal para esquinas y pestañas pequeñas.', 5128319, ['Punta fina para el detalle: esquinas, pestañas pequeñas y zonas difíciles.', 'Acero inoxidable, ligera y con un agarre cómodo.']),
    p(14, 'pinzas', 'Set de 3 pinzas de acero',         24.9, { desde: 10, precio: 19.9 }, 'Recta, curva y de detalle, en un estuche.', 5128089, ['Tres pinzas en un estuche: una recta para aislar, una curva para volumen y una de punta fina para el detalle.', 'Acero inoxidable con un agarre cómodo. Todo lo necesario para empezar, en un solo pedido.']),

    p(15, 'accesorios', 'Parches de hidrogel, 50 pares', 6.9, { desde: 10, precio: 5.2 }, 'Protegen la piel y mantienen la pestaña inferior en su sitio.', 8558434, ['Parches de hidrogel sin pelusa que protegen la piel y mantienen apartada la pestaña inferior durante el trabajo.', 'Se adhieren con suavidad, no dejan residuos y son de un solo uso. Caja de 50 pares.']),
    p(16, 'accesorios', 'Cepillos desechables, 100 uds',  4.9, { desde: 10, precio: 3.7 }, 'Para peinar las pestañas antes y después del set.', 5128317, ['Cepillos desechables para peinar las pestañas antes y después del set y retirar restos.', 'Caja de 100 unidades, de un solo uso, para mantener la higiene entre una clienta y otra.']),

    // Packs: artículos independientes (con su propio stock), sin precio al por mayor. El contenido va en la ficha.
    p(20, 'packs', 'Pack para empezar', 39.9, null, 'Pinzas, pegamento, pestañas y parches para tu primer set.', 5128320, ['Todo lo básico para montar tu primer set clásico sin tener que elegir producto por producto.', 'Incluye: pinza recta de aislamiento, pinza curva de volumen, pegamento extra fuerte de 5 ml, pestañas clásicas curva C de 0,15 mm y parches de hidrogel de 50 pares.', 'Por separado suma 50,50 €. Con el pack ahorras 10,60 €.']),
    p(21, 'packs', 'Pack de pestañas clásicas surtidas', 26.9, null, 'Curva C, curva D y efecto gato para tener variedad.', 7755525, ['Tres bandejas para cubrir los estilos clásicos más pedidos y no quedarte sin opciones con tus clientas.', 'Incluye: pestañas clásicas curva C de 0,15 mm, pestañas clásicas curva D de 0,15 mm y pestañas efecto gato.', 'Por separado suma 31,70 €. Con el pack ahorras 4,80 €.']),
    p(22, 'packs', 'Pack de volumen ruso', 44.9, null, 'Abanicos, mega volumen, pegamento de secado rápido y pinza.', 5128269, ['Pensado para quien trabaja volumen y quiere tener a mano lo que más se usa en esos sets.', 'Incluye: abanicos de volumen ruso 2D a 6D, pestañas mega volumen de 0,07 mm, pegamento de secado rápido de 5 ml y pinza curva de volumen.', 'Por separado suma 54,20 €. Con el pack ahorras 9,30 €.']),
  ],
}

// Stock y visibilidad de ejemplo (null = sin límite). Se editan desde el panel de la demo
const STOCK = { 8: 4, 13: 0 }
tienda.productos = tienda.productos.map(p => ({ ...p, stock: STOCK[p.id] ?? 60, visible: true }))
