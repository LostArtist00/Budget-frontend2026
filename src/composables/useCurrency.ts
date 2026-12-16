import { useSettingsStore } from '@/stores/settings'

// created once at module level, not on every call
const numberFormat = new Intl.NumberFormat('en-GB', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

// format amount with currency from settings
export function useCurrency() {
  const settings = useSettingsStore()

  function format(amount: number): string {
    return `${numberFormat.format(amount)} ${settings.currency}`
  }

  return { format }
}