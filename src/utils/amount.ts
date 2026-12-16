// amount must be a plain number, "12abc" and "-5" are rejected
const AMOUNT_PATTERN = /^\d+([.,]\d{1,2})?$/

// returns the parsed amount, or null when the input is not a valid number
export function parseAmount(input: string): number | null {
  const trimmed = input.trim()
  if (!AMOUNT_PATTERN.test(trimmed)) return null
  return parseFloat(trimmed.replace(',', '.'))
}