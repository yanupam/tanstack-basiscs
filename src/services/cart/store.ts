import { useSyncExternalStore } from 'react'
import type { CartItem, CartItemInput } from './types'

const STORAGE_KEY = 'cart'
const listeners = new Set<() => void>()

const read = (): CartItem[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as CartItem[]
  } catch {
    return []
  }
}

// useSyncExternalStore needs a stable snapshot reference between changes.
let snapshot = read()

const commit = (items: CartItem[]) => {
  snapshot = items
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  listeners.forEach((l) => l())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// Keep tabs/popups in sync.
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY) {
    snapshot = read()
    listeners.forEach((l) => l())
  }
})

export const cartActions = {
  add: (input: CartItemInput) => {
    const id = `${input.editorId}:${input.designId}`
    const item: CartItem = { ...input, id, addedAt: Date.now() }
    commit([...snapshot.filter((i) => i.id !== id), item])
  },
  remove: (id: string) => commit(snapshot.filter((i) => i.id !== id)),
  clear: () => commit([]),
}

export const useCart = () => useSyncExternalStore(subscribe, () => snapshot)
