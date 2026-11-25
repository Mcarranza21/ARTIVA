import { useEffect, useState } from 'react'
import { products } from '../data/demoData'
import { CommerceContext } from './commerceContextValue'

const CART_KEY = 'artiva-cart-v1'
const FAVORITES_KEY = 'artiva-favorites-v1'
function readStoredArray(key) {
  try {
    const stored = JSON.parse(window.localStorage.getItem(key) || '[]')
    return Array.isArray(stored) ? stored : []
  } catch {
    return []
  }
}

export function CommerceProvider({ children }) {
  const [items, setItems] = useState(() => readStoredArray(CART_KEY))
  const [favorites, setFavorites] = useState(() => readStoredArray(FAVORITES_KEY))

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(items))
  }, [items])

  useEffect(() => {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  }, [favorites])

  function addToCart(product, quantity = 1) {
    setItems((current) => {
      const existing = current.find((item) => item.productId === product.id)
      if (existing) {
        return current.map((item) => item.productId === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item)
      }
      return [...current, { productId: product.id, quantity }]
    })
  }

  function updateQuantity(productId, quantity) {
    setItems((current) => quantity < 1
      ? current.filter((item) => item.productId !== productId)
      : current.map((item) => item.productId === productId ? { ...item, quantity } : item))
  }

  function removeFromCart(productId) {
    setItems((current) => current.filter((item) => item.productId !== productId))
  }

  function clearCart() {
    setItems([])
  }

  function toggleFavorite(productId) {
    setFavorites((current) => current.includes(productId)
      ? current.filter((favoriteId) => favoriteId !== productId)
      : [...current, productId])
  }

  const cartItems = items
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) }))
    .filter((item) => item.product)
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0)

  return (
    <CommerceContext.Provider value={{
      items: cartItems,
      cartCount,
      subtotal,
      favorites,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleFavorite,
    }}>
      {children}
    </CommerceContext.Provider>
  )
}