import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSettingsStore = defineStore('settings', () => {
  const currency = ref('€')

  function setCurrency(value: string) {
    currency.value = value
  }

  return { currency, setCurrency }
})