import demoBowl from '../assets/artiva-demo-cuenco.webp'
import demoFlowerVase from '../assets/artiva-demo-florero.webp'
import demoJar from '../assets/artiva-demo-jarron.webp'
import demoPlanter from '../assets/artiva-demo-maceta.webp'
import demoPlate from '../assets/artiva-demo-plato.webp'
import demoMugs from '../assets/artiva-demo-tazas.webp'

const demoTimestamp = '2026-12-07T00:00:00.000Z'

// Fotografías locales ilustrativas de cerámica. No representan productos reales.
const illustrativePhotos = {
  mugs: { src: demoMugs, author: 'Katja Vogt', source: 'https://unsplash.com/photos/two-white-ceramic-mug-CipURjPCXOo', license: 'Unsplash License' },
  jar: { src: demoJar, author: 'Anna Khromova', source: 'https://unsplash.com/photos/three-unglazed-ceramic-vases-in-studio-HwjZ0OPeJ-k', license: 'Unsplash License' },
  plate: { src: demoPlate, author: 'Sirius Harrison', source: 'https://unsplash.com/photos/ceramic-plates-and-bowls-on-table-Wk4pE6aKIHM', license: 'Unsplash License' },
  planter: { src: demoPlanter, author: 'extrastu', source: 'https://unsplash.com/photos/indoor-plant-in-a-pot-surrounded-by-ceramic-pottery-WQ7pOcThVA0', license: 'Unsplash License' },
  bowl: { src: demoBowl, author: 'Ryoo Geon Uk', source: 'https://unsplash.com/photos/empty-white-ceramic-bowl-on-dark-surface-a2e7y_y_xhY', license: 'Unsplash License' },
  flowerVase: { src: demoFlowerVase, author: 'Linh Le', source: 'https://unsplash.com/photos/white-ceramic-vase-with-flower-a0rE64YJDA4', license: 'Unsplash License' },
}

export const categories = [
  { id: 'mesa', name: 'Cerámica de mesa', slug: 'mesa', detail: 'Piezas para compartir', image: illustrativePhotos.plate.src, active: true },
  { id: 'vajillas', name: 'Vajillas y tazas', slug: 'vajillas', detail: 'Hechas para cada día', image: illustrativePhotos.mugs.src, active: true },
  { id: 'jarrones', name: 'Jarrones', slug: 'jarrones', detail: 'Formas con identidad', image: illustrativePhotos.jar.src, active: true },
  { id: 'decoracion', name: 'Decoración', slug: 'decoracion', detail: 'Barro que da vida al hogar', image: illustrativePhotos.flowerVase.src, active: true },
]

// Los registros son marcadores anónimos de demostración, no perfiles personales.
export const artisans = Array.from({ length: 15 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0')
  return {
    id: `artesana-${number}`,
    name: `Artesana participante ${number}`,
    authorizedName: null,
    municipality: 'Santa Cruz Chinautla',
    department: 'Guatemala',
    place: 'Santa Cruz Chinautla, Guatemala',
    description: null,
    story: 'Perfil de demostración. La identidad y descripción solo se publicarán cuando estén confirmadas y autorizadas por la artesana.',
    photo: null,
    craft: 'Cerámica y decoración para el hogar',
    productIds: [],
    profileStatus: 'demo',
    isDemo: true,
    createdAt: demoTimestamp,
    updatedAt: demoTimestamp,
  }
})

const productRecords = [
  {
    id: 'tazas-alba', name: 'Set de tazas Alba', categoryId: 'vajillas', artisanId: 'artesana-01', price: 320,
    image: illustrativePhotos.mugs.src, alt: 'Tazas de cerámica en tonos naturales, fotografía ilustrativa', tag: 'Hecho a mano',
    description: 'Pieza de demostración inspirada en la cerámica de Chinautla, pensada para acompañar los momentos cotidianos.',
    materials: 'Cerámica (dato de demostración)', availability: 'Sujeto a confirmación con la artesana',
    availabilityStatus: 'pending_confirmation', estimatedProductionDays: null,
  },
  {
    id: 'jarron-nube', name: 'Jarrón Nube', categoryId: 'jarrones', artisanId: 'artesana-02', price: 275,
    image: illustrativePhotos.jar.src, alt: 'Jarrón de cerámica artesanal, fotografía ilustrativa', tag: 'Pieza de taller',
    description: 'Una forma de demostración con carácter artesanal, pensada como acento para un espacio del hogar.',
    materials: 'Cerámica (dato de demostración)', availability: 'Sujeto a confirmación con la artesana',
    availabilityStatus: 'pending_confirmation', estimatedProductionDays: null,
  },
  {
    id: 'plato-tierra', name: 'Plato Tierra', categoryId: 'mesa', artisanId: 'artesana-03', price: 210,
    image: illustrativePhotos.plate.src, alt: 'Plato de cerámica artesanal, fotografía ilustrativa', tag: 'Para compartir',
    description: 'Pieza de mesa de demostración que celebra el trabajo manual y la tradición alfarera de Santa Cruz Chinautla.',
    materials: 'Cerámica (dato de demostración)', availability: 'Sujeto a confirmación con la artesana',
    availabilityStatus: 'pending_confirmation', estimatedProductionDays: null,
  },
  {
    id: 'maceta-barro', name: 'Maceta Barro', categoryId: 'decoracion', artisanId: 'artesana-04', price: 240,
    image: illustrativePhotos.planter.src, alt: 'Maceta de cerámica artesanal, fotografía ilustrativa', tag: 'Para el hogar',
    description: 'Objeto decorativo de demostración, creado para sumar calidez y oficio a los espacios cotidianos.',
    materials: 'Cerámica (dato de demostración)', availability: 'Sujeto a confirmación con la artesana',
    availabilityStatus: 'pending_confirmation', estimatedProductionDays: null,
  },
  {
    id: 'cuenco-luna', name: 'Cuenco Luna', categoryId: 'mesa', artisanId: 'artesana-05', price: 185,
    image: illustrativePhotos.bowl.src, alt: 'Cuenco de cerámica en tonos naturales, fotografía ilustrativa', tag: 'Pieza única',
    description: 'Cuenco de demostración para la mesa o el hogar. Su precio final debe ser establecido por la artesana.',
    materials: 'Cerámica (dato de demostración)', availability: 'Sujeto a confirmación con la artesana',
    availabilityStatus: 'pending_confirmation', estimatedProductionDays: null,
  },
  {
    id: 'florero-raiz', name: 'Florero Raíz', categoryId: 'decoracion', artisanId: 'artesana-06', price: 295,
    image: illustrativePhotos.flowerVase.src, alt: 'Florero de cerámica, fotografía ilustrativa', tag: 'Hecho a mano',
    description: 'Pieza decorativa de demostración que acerca el trabajo de las artesanas de Chinautla a nuevos hogares.',
    materials: 'Cerámica (dato de demostración)', availability: 'Sujeto a confirmación con la artesana',
    availabilityStatus: 'pending_confirmation', estimatedProductionDays: null,
  },
]

export const products = productRecords.map((product) => {
  const category = categories.find((candidate) => candidate.id === product.categoryId)
  return {
    ...product,
    category: category.name,
    artisanPriceGTQ: product.price,
    images: [{ storagePath: null, demoSource: product.image, alt: product.alt, isIllustrative: true, authorized: false }],
    publicationStatus: 'published',
    isDemo: true,
    createdAt: demoTimestamp,
    updatedAt: demoTimestamp,
  }
})

artisans.forEach((artisan) => {
  artisan.productIds = products.filter((product) => product.artisanId === artisan.id).map((product) => product.id)
})

export function getArtisan(artisanId) {
  return artisans.find((artisan) => artisan.id === artisanId)
}

export function getProductsByArtisan(artisanId) {
  return products.filter((product) => product.artisanId === artisanId)
}

export function formatPrice(amount) {
  return `Q ${amount.toLocaleString('es-GT')}`
}

export function imageUrl(image) {
  if (image === 'photo-1610701596007-11502861dcfa') return illustrativePhotos.mugs.src
  return typeof image === 'string' ? image : image?.src ?? ''
}
