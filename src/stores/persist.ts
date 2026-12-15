import type { PiniaPlugin } from 'pinia'

const STORAGE_PREFIX = 'coinly:'

// save state to localStorage, restore on page load
export const persistPlugin: PiniaPlugin = ({ store }) => {
  const key = STORAGE_PREFIX + store.$id

  const saved = localStorage.getItem(key)
  if (saved !== null) {
    try {
      store.$patch(JSON.parse(saved))
    } catch {
      // broken saved data, drop it and use defaults
      localStorage.removeItem(key)
    }
  }

  
  store.$subscribe((_mutation, state) => {
    localStorage.setItem(key, JSON.stringify(state))
  })
}