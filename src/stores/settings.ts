import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSettingsStore = defineStore('settings', () => {
  const currency = ref('€')
  const theme = ref<'light' | 'dark'>('light')

  function setCurrency(value: string) {
    currency.value = value
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  return { currency, setCurrency, theme, toggleTheme }
})