export const categories = [
  { name: 'Textiles', slug: 'textiles', detail: 'Telar, bordado y tradición', image: 'photo-1604881991720-f91add269bed' },
  { name: 'Cerámica', slug: 'ceramica', detail: 'Barro con historia', image: 'photo-1610701596007-11502861dcfa' },
  { name: 'Accesorios', slug: 'accesorios', detail: 'Pequeños tesoros únicos', image: 'photo-1535632066927-ab7c9ab60908' },
  { name: 'Hogar', slug: 'hogar', detail: 'Detalles que cuentan', image: 'photo-1600210492486-724fe5c67fb0' },
]

export const artisans = [
  {
    id: 'maria-chavajay',
    name: 'María Chavajay',
    place: 'San Juan La Laguna, Sololá',
    image: 'photo-1531123897727-8f129e1688ce',
    craft: 'Tejido en telar de cintura',
    story: 'Perfil de demostración. María representa a las creadoras que mantienen vivos los saberes textiles y los comparten a través de cada pieza.',
  },
  {
    id: 'rosa-ajanel',
    name: 'Rosa Ajanel',
    place: 'San Antonio Palopó, Sololá',
    image: 'photo-1544005313-94ddf0286df2',
    craft: 'Cerámica pintada a mano',
    story: 'Perfil de demostración. Rosa encuentra inspiración en las formas de su entorno y en los objetos cotidianos hechos para acompañar el hogar.',
  },
  {
    id: 'juana-ical',
    name: 'Juana Ical',
    place: 'Cobán, Alta Verapaz',
    image: 'photo-1534528741775-53994a69daeb',
    craft: 'Bordado tradicional',
    story: 'Perfil de demostración. Juana explora el color y el bordado como una forma de contar historias que se transmiten entre generaciones.',
  },
  {
    id: 'lucia-choc',
    name: 'Lucía Choc',
    place: 'Santiago Atitlán, Sololá',
    image: 'photo-1531123897727-8f129e1688ce',
    craft: 'Accesorios hechos a mano',
    story: 'Perfil de demostración. Lucía transforma materiales y detalles pequeños en accesorios pensados para acompañar cada día.',
  },
]

export const products = [
  {
    id: 'bolso-ixchel',
    name: 'Bolso Ixchel',
    category: 'Textiles',
    artisanId: 'maria-chavajay',
    price: 485,
    image: 'photo-1604881991720-f91add269bed',
    alt: 'Textil artesanal tejido en tonos naturales',
    tag: 'Pieza única',
    description: 'Un accesorio de demostración inspirado en los colores y las tramas del tejido guatemalteco. Cada detalle celebra el trabajo hecho a mano.',
    materials: 'Textil tejido y forro de algodón (datos de demostración)',
    availability: 'Disponibilidad de demostración',
  },
  {
    id: 'tazas-alba',
    name: 'Set de tazas Alba',
    category: 'Cerámica',
    artisanId: 'rosa-ajanel',
    price: 320,
    image: 'photo-1610701596007-11502861dcfa',
    alt: 'Tazas de cerámica artesanal en tonos naturales',
    tag: 'Hecho a mano',
    description: 'Un set de demostración para la mesa de todos los días, con formas sencillas y acabados que dejan ver el carácter de la cerámica.',
    materials: 'Cerámica esmaltada (datos de demostración)',
    availability: 'Disponibilidad de demostración',
  },
  {
    id: 'camino-sol',
    name: 'Camino de mesa Sol',
    category: 'Textiles',
    artisanId: 'juana-ical',
    price: 560,
    image: 'photo-1604881991720-f91add269bed',
    alt: 'Textil artesanal con trama y colores cálidos',
    tag: 'Telar de cintura',
    description: 'Un textil de demostración para vestir la mesa con color, trama y un ritmo inspirado en las técnicas tradicionales.',
    materials: 'Algodón (datos de demostración)',
    availability: 'Disponibilidad de demostración',
  },
  {
    id: 'aretes-tierra',
    name: 'Aretes Tierra',
    category: 'Accesorios',
    artisanId: 'lucia-choc',
    price: 185,
    image: 'photo-1535632066927-ab7c9ab60908',
    alt: 'Aretes artesanales hechos a mano',
    tag: 'Edición limitada',
    description: 'Un par de aretes de demostración con una silueta ligera y detalles inspirados en la riqueza de los materiales naturales.',
    materials: 'Materiales mixtos (datos de demostración)',
    availability: 'Disponibilidad de demostración',
  },
  {
    id: 'cojin-lago',
    name: 'Funda de cojín Lago',
    category: 'Hogar',
    artisanId: 'maria-chavajay',
    price: 390,
    image: 'photo-1600210492486-724fe5c67fb0',
    alt: 'Detalle textil artesanal para el hogar',
    tag: 'Para el hogar',
    description: 'Una funda de cojín de demostración que aporta textura y calidez a los espacios cotidianos.',
    materials: 'Textil y algodón (datos de demostración)',
    availability: 'Disponibilidad de demostración',
  },
  {
    id: 'jarron-nube',
    name: 'Jarrón Nube',
    category: 'Cerámica',
    artisanId: 'rosa-ajanel',
    price: 275,
    image: 'photo-1610701596007-11502861dcfa',
    alt: 'Pieza de cerámica artesanal hecha a mano',
    tag: 'Pieza de taller',
    description: 'Un jarrón de demostración de líneas orgánicas, pensado como acento sencillo para cualquier rincón.',
    materials: 'Cerámica (datos de demostración)',
    availability: 'Disponibilidad de demostración',
  },
]

export function getArtisan(artisanId) {
  return artisans.find((artisan) => artisan.id === artisanId)
}

export function getProductsByArtisan(artisanId) {
  return products.filter((product) => product.artisanId === artisanId)
}

export function formatPrice(amount) {
  return `Q ${amount.toLocaleString('es-GT')}`
}

export function imageUrl(image, width = 800) {
  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`
}