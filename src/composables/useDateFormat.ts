// format dates for display, e.g. 15 Dec 2026
export function useDateFormat() {
  function format(date: string): string {
    // manual split = local time, not UTC
    const [year, month, day] = date.split('-').map(Number)
    if (!year || !month || !day) return date
    return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  function today(): string {
    const now = new Date()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${now.getFullYear()}-${month}-${day}`
  }

  return { format, today }
}