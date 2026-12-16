import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSettingsStore = defineStore('settings', () => {
  const currency = ref('€')
  const theme = ref<'light' | 'dark'>('light')
  // total spending cap for the whole month, null = no cap
  const monthlyLimit = ref<number | null>(null)

  function setCurrency(value: string) {
    currency.value = value
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  function setMonthlyLimit(value: number | null) {
    monthlyLimit.value = value
  }

  return { currency, setCurrency, theme, toggleTheme, monthlyLimit, setMonthlyLimit }
})