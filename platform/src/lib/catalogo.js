/* Catálogo editable en local (solo para la demo, sin base de datos).
   Los cambios del panel se guardan en este navegador (localStorage) y la tienda los lee de ahí.
   Cuando haya base de datos, este archivo es el único que habría que cambiar: leerCatalogo, guardarCatalogo y restablecerCatalogo.
   Un producto: { id, categoria, nombre, precio, mayor, descripcion, detalle[], imagen, alt, stock (null = sin límite), visible } */

const clave = slug => `catalogo-${slug}`

export function leerCatalogo(slug) {
  try {
    const v = JSON.parse(localStorage.getItem(clave(slug)) ?? 'null')
    return Array.isArray(v) ? v : null
  } catch {
    return null
  }
}

// Devuelve false si el navegador no tiene espacio para guardarlo
export function guardarCatalogo(slug, productos) {
  try {
    localStorage.setItem(clave(slug), JSON.stringify(productos))
    return true
  } catch {
    return false
  }
}

export function restablecerCatalogo(slug) {
  try { localStorage.removeItem(clave(slug)) } catch { /* sin almacenamiento */ }
}

// La demo tal como la ve el visitante: con los cambios del panel y sin los productos ocultos
export function catalogoEfectivo(demo) {
  const base = demo?.tienda?.productos
  if (!base) return demo
  const visibles = (leerCatalogo(demo.slug) ?? base).filter(p => p.visible !== false)
  return {
    ...demo,
    tienda: { ...demo.tienda, productos: visibles },
    catalogo: demo.catalogo
      ? {
          ...demo.catalogo,
          productos: demo.catalogo.productos.map(p => visibles.find(v => v.id === p.id)).filter(Boolean),
          ...(demo.catalogo.packs && { packs: { ...demo.catalogo.packs, productos: demo.catalogo.packs.productos.map(p => visibles.find(v => v.id === p.id)).filter(Boolean) } }),
        }
      : demo.catalogo,
  }
}

// Reduce una foto para que quepa en el navegador: lado máximo de 900 px, JPEG
export function reducirImagen(archivo, maximo = 900) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(archivo)
    const img = new Image()
    img.onload = () => {
      const escala = Math.min(1, maximo / Math.max(img.width, img.height))
      const lienzo = document.createElement('canvas')
      lienzo.width = Math.round(img.width * escala)
      lienzo.height = Math.round(img.height * escala)
      lienzo.getContext('2d').drawImage(img, 0, 0, lienzo.width, lienzo.height)
      URL.revokeObjectURL(url)
      resolve(lienzo.toDataURL('image/jpeg', 0.82))
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('No se pudo leer la imagen')) }
    img.src = url
  })
}
