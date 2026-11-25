import { useContext } from 'react'
import { CommerceContext } from './commerceContextValue'

export function useCommerce() {
  const context = useContext(CommerceContext)
  if (!context) throw new Error('useCommerce debe utilizarse dentro de CommerceProvider')
  return context
}