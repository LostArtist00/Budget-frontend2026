<script setup lang="ts">
import { computed, ref } from 'vue'
import { useTransactionsStore } from '@/stores/transactions'
import { useCategoriesStore } from '@/stores/categories'
import TransactionTable from '@/components/transactions/TransactionTable.vue'
import EmptyState from '@/components/common/EmptyState.vue'

const transactions = useTransactionsStore()
const categories = useCategoriesStore()

const search = ref('')
const categoryFilter = ref('all')
const typeFilter = ref<'all' | 'income' | 'expense'>('all')
const sortBy = ref<'date' | 'amount'>('date')
const sortDir = ref<'asc' | 'desc'>('desc')

const filteredTransactions = computed(() => {
  const term = search.value.toLowerCase()

  const result = transactions.items.filter((t) => {
    if (typeFilter.value !== 'all' && t.type !== typeFilter.value) return false
    if (categoryFilter.value !== 'all' && t.categoryId !== categoryFilter.value) return false
    if (term && !t.description.toLowerCase().includes(term)) return false
    return true
  })

  const dir = sortDir.value === 'asc' ? 1 : -1
  result.sort((a, b) => {
    if (sortBy.value === 'amount') return dir * (a.amount - b.amount)
    return dir * a.date.localeCompare(b.date)
  })

  return result
})

function toggleSort(field: 'date' | 'amount') {
  if (sortBy.value === field) {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortBy.value = field
    sortDir.value = 'desc'
  }
}
</script>

<template>
  <div>
    <h1 class="h3 mb-1">Transactions</h1>
    <p class="text-secondary mb-4">All your income and expenses in one place.</p>

    <div class="card shadow-sm mb-3">
      <div class="card-body d-flex flex-wrap gap-2 align-items-center">
        <input
          v-model="search"
          type="search"
          class="form-control"
          style="width: 220px"
          placeholder="Search..."
        >
        <select v-model="categoryFilter" class="form-select" style="width: 190px">
          <option value="all">All categories</option>
          <option v-for="category in categories.items" :key="category.id" :value="category.id">
            {{ category.icon }} {{ category.name }}
          </option>
        </select>
        <div class="btn-group">
          <button
            type="button"
            class="btn btn-outline-secondary"
            :class="{ active: typeFilter === 'all' }"
            @click="typeFilter = 'all'"
          >
            All
          </button>
          <button
            type="button"
            class="btn btn-outline-secondary"
            :class="{ active: typeFilter === 'income' }"
            @click="typeFilter = 'income'"
          >
            Income
          </button>
          <button
            type="button"
            class="btn btn-outline-secondary"
            :class="{ active: typeFilter === 'expense' }"
            @click="typeFilter = 'expense'"
          >
            Expense
          </button>
        </div>
        <span class="text-secondary ms-auto">
          {{ filteredTransactions.length }} of {{ transactions.items.length }}
        </span>
      </div>
    </div>

    <TransactionTable
      v-if="filteredTransactions.length > 0"
      :transactions="filteredTransactions"
      :sort-by="sortBy"
      :sort-dir="sortDir"
      @sort="toggleSort"
    />
    <EmptyState v-else>No transactions match your filters.</EmptyState>
  </div>
</template>