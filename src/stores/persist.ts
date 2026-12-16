import type { PiniaPlugin } from 'pinia'

const STORAGE_PREFIX = 'coinly:'

// save state to localStorage - restore on page load
export const persistPlugin: PiniaPlugin = ({ store }) => {
  const key = STORAGE_PREFIX + store.$id

  try {
    const saved = localStorage.getItem(key)
    if (saved !== null) {
      store.$patch(JSON.parse(saved))
    }
  } catch {
    // broken or unreadable saved data, drop it and use defaults
    try {
      localStorage.removeItem(key)
    } catch {
      // storage unavailable -app just runs without persistence
    }
  }

  store.$subscribe((_mutation, state) => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // quota/storage full kepp working in memory
    }
  })
}