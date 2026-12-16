import type { Category, Goal, Transaction } from '@/types'

// the shape of a backup file; version allows future format changes
export interface Backup {
  version: 1
  transactions: Transaction[]
  categories: Category[]
  goals: Goal[]
}

export function createBackup(
  transactions: Transaction[],
  categories: Category[],
  goals: Goal[],
): string {
  const backup: Backup = {
    version: 1,
    transactions: JSON.parse(JSON.stringify(transactions)),
    categories: JSON.parse(JSON.stringify(categories)),
    goals: JSON.parse(JSON.stringify(goals)),
  }
  return JSON.stringify(backup, null, 2)
}

// small type guards: an import from a file is never trustworthy
function isTransaction(value: unknown): value is Transaction {
  const t = value as Transaction
  return (
    !!t &&
    typeof t.id === 'string' &&
    typeof t.description === 'string' &&
    typeof t.date === 'string' &&
    (t.type === 'income' || t.type === 'expense') &&
    typeof t.amount === 'number' &&
    Number.isFinite(t.amount) &&
    (t.categoryId === null || typeof t.categoryId === 'string')
  )
}

function isCategory(value: unknown): value is Category {
  const c = value as Category
  return (
    !!c &&
    typeof c.id === 'string' &&
    typeof c.name === 'string' &&
    typeof c.color === 'string' &&
    (c.monthlyLimit === null || (typeof c.monthlyLimit === 'number' && Number.isFinite(c.monthlyLimit)))
  )
}

function isGoal(value: unknown): value is Goal {
  const g = value as Goal
  return (
    !!g &&
    typeof g.id === 'string' &&
    typeof g.name === 'string' &&
    typeof g.target === 'number' &&
    Number.isFinite(g.target) &&
    typeof g.saved === 'number' &&
    Number.isFinite(g.saved) &&
    typeof g.color === 'string'
  )
}

// returns null when the file is not a valid Coinly backup
export function parseBackup(text: string): Backup | null {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return null
  }
  if (!data || typeof data !== 'object') return null
  const backup = data as Partial<Backup>
  if (
    backup.version !== 1 ||
    !Array.isArray(backup.transactions) ||
    !Array.isArray(backup.categories) ||
    !Array.isArray(backup.goals)
  ) {
    return null
  }
  if (
    !backup.transactions.every(isTransaction) ||
    !backup.categories.every(isCategory) ||
    !backup.goals.every(isGoal)
  ) {
    return null
  }
  return {
    version: 1,
    transactions: backup.transactions,
    categories: backup.categories,
    goals: backup.goals,
  }
}

// JSON has no BOM need (unlike CSV for Excel)
export function downloadBackup(filename: string, content: string) {
  const blob = new Blob([content], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}