import type { Category, Goal, Transaction } from '@/types'

// demo data
function daysAgo(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() - days)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function createSeedCategories(): Category[] {
  return [
    { id: 'cat-food', name: 'Food', color: '#f97316', monthlyLimit: 300 },
    { id: 'cat-transport', name: 'Transport', color: '#3b82f6', monthlyLimit: 100 },
    { id: 'cat-housing', name: 'Housing', color: '#8b5cf6', monthlyLimit: 450 },
    { id: 'cat-entertainment', name: 'Entertainment', color: '#ec4899', monthlyLimit: 120 },
    { id: 'cat-health', name: 'Health', color: '#14b8a6', monthlyLimit: 60 },
    { id: 'cat-shopping', name: 'Shopping', color: '#eab308', monthlyLimit: 150 },
    { id: 'cat-salary', name: 'Salary', color: '#22c55e', monthlyLimit: null },
    { id: 'cat-other', name: 'Other', color: '#64748b', monthlyLimit: null },
  ]
}

export function createSeedTransactions(): Transaction[] {
  return [
    // income
    { id: 'tx-1', type: 'income', amount: 1450, categoryId: 'cat-salary', description: 'Monthly salary', date: daysAgo(46) },
    { id: 'tx-2', type: 'income', amount: 1450, categoryId: 'cat-salary', description: 'Monthly salary', date: daysAgo(16) },
    { id: 'tx-3', type: 'income', amount: 250, categoryId: 'cat-other', description: 'Logo design project', date: daysAgo(9) },
    { id: 'tx-4', type: 'income', amount: 80, categoryId: 'cat-other', description: 'Sold old bike', date: daysAgo(23) },
    // food
    { id: 'tx-5', type: 'expense', amount: 64.2, categoryId: 'cat-food', description: 'Weekly groceries - Tesco', date: daysAgo(2) },
    { id: 'tx-6', type: 'expense', amount: 48.75, categoryId: 'cat-food', description: 'Weekly groceries - Lidl', date: daysAgo(6) },
    { id: 'tx-7', type: 'expense', amount: 71.3, categoryId: 'cat-food', description: 'Weekly groceries', date: daysAgo(13) },
    { id: 'tx-8', type: 'expense', amount: 55.4, categoryId: 'cat-food', description: 'Weekly groceries', date: daysAgo(27) },
    { id: 'tx-9', type: 'expense', amount: 38.5, categoryId: 'cat-food', description: 'Dinner with friends', date: daysAgo(10) },
    { id: 'tx-10', type: 'expense', amount: 3.8, categoryId: 'cat-food', description: 'Coffee', date: daysAgo(1) },
    // transport
    { id: 'tx-11', type: 'expense', amount: 37, categoryId: 'cat-transport', description: 'Bus monthly pass', date: daysAgo(19) },
    { id: 'tx-12', type: 'expense', amount: 62, categoryId: 'cat-transport', description: 'Petrol', date: daysAgo(12) },
    { id: 'tx-13', type: 'expense', amount: 12.4, categoryId: 'cat-transport', description: 'Taxi home', date: daysAgo(4) },
    // housing
    { id: 'tx-14', type: 'expense', amount: 420, categoryId: 'cat-housing', description: 'Rent', date: daysAgo(15) },
    { id: 'tx-15', type: 'expense', amount: 58.9, categoryId: 'cat-housing', description: 'Electricity bill', date: daysAgo(29) },
    { id: 'tx-16', type: 'expense', amount: 22.99, categoryId: 'cat-housing', description: 'Internet', date: daysAgo(25) },
    // entertainment
    { id: 'tx-17', type: 'expense', amount: 12.99, categoryId: 'cat-entertainment', description: 'Netflix', date: daysAgo(17) },
    { id: 'tx-18', type: 'expense', amount: 8.99, categoryId: 'cat-entertainment', description: 'Spotify', date: daysAgo(17) },
    { id: 'tx-19', type: 'expense', amount: 16, categoryId: 'cat-entertainment', description: 'Cinema', date: daysAgo(5) },
    { id: 'tx-20', type: 'expense', amount: 45, categoryId: 'cat-entertainment', description: 'Concert tickets', date: daysAgo(31) },
    // health
    { id: 'tx-21', type: 'expense', amount: 18.7, categoryId: 'cat-health', description: 'Pharmacy', date: daysAgo(7) },
    { id: 'tx-22', type: 'expense', amount: 60, categoryId: 'cat-health', description: 'Dentist', date: daysAgo(36) },
    // shopping
    { id: 'tx-23', type: 'expense', amount: 89.99, categoryId: 'cat-shopping', description: 'New sneakers', date: daysAgo(21) },
    { id: 'tx-24', type: 'expense', amount: 14.9, categoryId: 'cat-shopping', description: 'Book', date: daysAgo(11) },
    // other
    { id: 'tx-25', type: 'expense', amount: 15, categoryId: 'cat-other', description: 'Haircut', date: daysAgo(3) },
  ]
}

export function createSeedGoals(): Goal[] {
  return [
    { id: 'goal-comics', name: 'Comic collection', target: 120, saved: 45, color: '#ec4899' },
    { id: 'goal-bike', name: 'New bike', target: 450, saved: 180, color: '#3b82f6' },
  ]
}