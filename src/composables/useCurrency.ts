import { useSettingsStore } from '@/stores/settings'

// format amount with currency from settings
export function useCurrency() {
  const settings = useSettingsStore()

  function format(amount: number): string {
    return `${amount.toFixed(2)} ${settings.currency}`
  }

  return { format }
}