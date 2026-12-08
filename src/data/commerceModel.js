export const productAvailabilityStatuses = Object.freeze([
  'pending_confirmation',
  'available',
  'unavailable',
])

export const productPublicationStatuses = Object.freeze([
  'draft',
  'published',
  'archived',
])

export const artisanProfileStatuses = Object.freeze([
  'demo',
  'pending_authorization',
  'active',
  'inactive',
])

export const orderStatuses = Object.freeze([
  'request_received',
  'pending_confirmation',
  'confirmed',
  'coordinating_with_artisan',
  'preparing',
  'shipped',
  'delivered',
  'cancelled',
])

export const artisanCoordinationStatuses = Object.freeze([
  'not_started',
  'availability_requested',
  'availability_confirmed',
  'preparing',
  'ready_for_delivery',
  'completed',
  'cancelled',
])

function createOrderId() {
  return globalThis.crypto?.randomUUID?.() ?? `demo-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function createOrderDraft({ buyer, items, products, now = new Date().toISOString(), id = createOrderId() }) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('No se puede crear una solicitud sin productos.')
  }

  const orderItems = items.map(({ productId, quantity }) => {
    const product = products.find((candidate) => candidate.id === productId)
    if (!product) throw new Error(`No se encontró el producto ${productId}.`)
    if (!Number.isInteger(quantity) || quantity < 1) throw new RangeError('La cantidad debe ser un entero positivo.')

    const priceAtPurchaseGTQ = product.artisanPriceGTQ ?? product.price
    const lineTotalGTQ = Math.round(priceAtPurchaseGTQ * quantity * 100) / 100
    return {
      productId: product.id,
      artisanId: product.artisanId,
      productNameAtPurchase: product.name,
      quantity,
      priceAtPurchaseGTQ,
      lineTotalGTQ,
    }
  })

  const productsTotalGTQ = Math.round(orderItems.reduce((sum, item) => sum + item.lineTotalGTQ, 0) * 100) / 100

  return {
    id,
    createdAt: now,
    updatedAt: now,
    customer: {
      name: buyer.name,
      phone: buyer.phone,
      email: buyer.email || null,
      deliveryAddress: {
        address: buyer.address,
        municipality: buyer.municipality,
        department: buyer.department,
      },
    },
    items: orderItems,
    productsTotalGTQ,
    shippingCostGTQ: null,
    totalGTQ: null,
    status: 'request_received',
    artisanCoordinationStatus: 'not_started',
    inventoryConfirmed: false,
    note: buyer.note || null,
  }
}
