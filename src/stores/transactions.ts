import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Transaction } from '@/types'
import { createSeedTransactions } from '@/data/seedData'

export const useTransactionsStore = defineStore('transactions', () => {
  const items = ref<Transaction[]>(createSeedTransactions())

  const totalIncome = computed(() =>
    items.value
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),
  )

  const totalExpenses = computed(() =>
    items.value
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),
  )

  const balance = computed(() => totalIncome.value - totalExpenses.value)

  // newest first, for dashboard
  const recent = computed(() =>
    [...items.value]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 5),
  )

  function currentMonthPrefix(): string {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  }

  // current month expenses grouped by category id
  const spendingThisMonth = computed(() => {
    const monthPrefix = currentMonthPrefix()

    const result: Record<string, number> = {}
    for (const t of items.value) {
      if (t.type !== 'expense' || !t.categoryId || !t.date.startsWith(monthPrefix)) continue
      result[t.categoryId] = (result[t.categoryId] ?? 0) + t.amount
    }
    return result
  })

  const incomeThisMonth = computed(() =>
    items.value
      .filter((t) => t.type === 'income' && t.date.startsWith(currentMonthPrefix()))
      .reduce((sum, t) => sum + t.amount, 0),
  )

  // all expenses this month, uncategorized included (total-budget number)
  const spentThisMonth = computed(() =>
    items.value
      .filter((t) => t.type === 'expense' && t.date.startsWith(currentMonthPrefix()))
      .reduce((sum, t) => sum + t.amount, 0),
  )

  function add(data: Omit<Transaction, 'id'>) {
    items.value.push({ ...data, id: crypto.randomUUID() })
  }

  function update(id: string, changes: Omit<Transaction, 'id'>) {
    const item = items.value.find((t) => t.id === id)
    if (item) Object.assign(item, changes)
  }

  function remove(id: string) {
    items.value = items.value.filter((t) => t.id !== id)
  }

  function moveToCategory(fromCategoryId: string, toCategoryId: string) {
    // keep history when deleting a category
    for (const t of items.value) {
      if (t.categoryId === fromCategoryId) t.categoryId = toCategoryId
    }
  }

  function clearAll() {
    items.value = []
  }

  // used by backup import: swap the whole list in one step
  function replaceAll(next: Transaction[]) {
    items.value = next
  }

  function restoreDemoData() {
    items.value = createSeedTransactions()
  }

  return {
    items,
    totalIncome,
    totalExpenses,
    balance,
    recent,
    spendingThisMonth,
    incomeThisMonth,
    spentThisMonth,
    add,
    update,
    remove,
    moveToCategory,
    clearAll,
    replaceAll,
    restoreDemoData,
  }
})