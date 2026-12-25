/* Productos de ejemplo de la tienda de Brilash. Datos inventados: se sustituirán por los reales del cliente.
   precio: al por menor. mayor: { desde, precio } es el precio unitario a partir de esa cantidad.
   Las fotos son de stock (Pexels), una distinta por producto y de la misma familia, sin ser exactas: se cambiarán por las reales. */

const px = (id, w, h) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`

const foto = id => px(id, 800, 1000)

const p = (id, categoria, nombre, precio, mayor, descripcion, imagen) => ({
  id, categoria, nombre, precio, mayor, descripcion,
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
  ],
  productos: [
    p(1,  'pestanas', 'Pestañas clásicas curva C, 0,15 mm', 9.9,  { desde: 10, precio: 7.9 },  'Bandeja de 16 filas con largos mezclados de 8 a 14 mm.', 5128261),
    p(2,  'pestanas', 'Pestañas clásicas curva D, 0,15 mm', 9.9,  { desde: 10, precio: 7.9 },  'Rizo más abierto, para un efecto más marcado.', 7755523),
    p(3,  'pestanas', 'Abanicos de volumen ruso 2D a 6D',   14.5, { desde: 10, precio: 11.5 }, 'Abanicos prehechos, listos para aplicar.', 7755524),
    p(4,  'pestanas', 'Pestañas mega volumen 0,07 mm',      12.9, { desde: 10, precio: 10.2 }, 'Fibra ligera para sets voluminosos sin peso.', 8558524),
    p(5,  'pestanas', 'Pestañas efecto gato',               11.9, { desde: 10, precio: 9.5 },  'Largos de 7 a 13 mm que alargan el extremo del ojo.', 8558536),

    p(7,  'pegamentos', 'Pegamento extra fuerte, 5 ml',          14.9, { desde: 10, precio: 11.9 }, 'Seca en 1 o 2 segundos y aguanta hasta 6 semanas.', 11966581),
    p(8,  'pegamentos', 'Pegamento de secado rápido, 5 ml',      16.9, { desde: 10, precio: 13.5 }, 'Pensado para volumen: seca en 1 segundo.', 4721532),
    p(9,  'pegamentos', 'Pegamento para piel sensible, 5 ml',    15.9, { desde: 10, precio: 12.7 }, 'Baja emisión de vapores y menos irritación.', 5128264),
    p(10, 'pegamentos', 'Removedor en crema, 15 g',               7.5, { desde: 10, precio: 5.9 },  'Disuelve el pegamento sin tocar la piel.', 3373728),

    p(11, 'pinzas', 'Pinza recta de aislamiento',       8.9,  { desde: 10, precio: 6.9 },  'Acero inoxidable, punta precisa para separar cada pestaña.', 5128316),
    p(12, 'pinzas', 'Pinza curva de volumen',           9.9,  { desde: 10, precio: 7.9 },  'Para tomar y colocar abanicos con control.', 7755650),
    p(13, 'pinzas', 'Pinza de punta fina para detalle', 8.5,  { desde: 10, precio: 6.6 },  'Ideal para esquinas y pestañas pequeñas.', 5128319),
    p(14, 'pinzas', 'Set de 3 pinzas de acero',         24.9, { desde: 10, precio: 19.9 }, 'Recta, curva y de detalle, en un estuche.', 5128089),

    p(15, 'accesorios', 'Parches de hidrogel, 50 pares', 6.9, { desde: 10, precio: 5.2 }, 'Protegen la piel y mantienen la pestaña inferior en su sitio.', 8558434),
    p(16, 'accesorios', 'Cepillos desechables, 100 uds',  4.9, { desde: 10, precio: 3.7 }, 'Para peinar las pestañas antes y después del set.', 5128317),
  ],
}
