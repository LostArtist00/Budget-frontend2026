<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Transaction } from '@/types'
import { useTransactionsStore } from '@/stores/transactions'
import { useCategoriesStore } from '@/stores/categories'
import TransactionTable from '@/components/transactions/TransactionTable.vue'
import TransactionForm from '@/components/transactions/TransactionForm.vue'
import ModalDialog from '@/components/common/ModalDialog.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { useSnackbar } from '@/composables/useSnackbar'
import { useDateFormat } from '@/composables/useDateFormat'
import { downloadCsv, toCsv } from '@/utils/csv'

const transactions = useTransactionsStore()
const categories = useCategoriesStore()

const { show } = useSnackbar()
const { today } = useDateFormat()

const search = ref('')
const categoryFilter = ref('all')
const typeFilter = ref<'all' | 'income' | 'expense'>('all')
const sortBy = ref<'date' | 'amount'>('date')
const sortDir = ref<'asc' | 'desc'>('desc')

const showModal = ref(false)
const editingTransaction = ref<Transaction | null>(null)

const deletingTransaction = ref<Transaction | null>(null)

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

const deleteMessage = computed(() =>
  deletingTransaction.value
    ? `Delete "${deletingTransaction.value.description}" permanently? This cannot be undone.`
    : '',
)

function toggleSort(field: 'date' | 'amount') {
  if (sortBy.value === field) {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortBy.value = field
    sortDir.value = 'desc'
  }
}

function openAddForm() {
  editingTransaction.value = null
  showModal.value = true
}

function openEditForm(transaction: Transaction) {
  editingTransaction.value = transaction
  showModal.value = true
}

function handleSave(data: Omit<Transaction, 'id'>) {
  if (editingTransaction.value) {
    transactions.update(editingTransaction.value.id, data)
    show('Transaction updated')
  } else {
    transactions.add(data)
    show('Transaction added')
  }
  showModal.value = false
}

function openDeleteForm(transaction: Transaction) {
  deletingTransaction.value = transaction
}

function confirmDelete() {
  if (deletingTransaction.value) {
    transactions.remove(deletingTransaction.value.id)
    show('Transaction deleted')
  }
  deletingTransaction.value = null
}

function exportCsv() {
  const header = ['Date', 'Type', 'Description', 'Category', 'Amount']
  const rows = filteredTransactions.value.map((t) => [
    t.date,
    t.type,
    t.description,
    categories.get(t.categoryId)?.name ?? 'Uncategorized',
    String(t.amount),
  ])
  downloadCsv(`coinly-transactions-${today()}.csv`, toCsv([header, ...rows]))
  show(`Exported ${rows.length} transactions`)
}
</script>

<template>
  <div>
    <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-4">
      <div>
        <h1 class="h3 mb-1">Transactions</h1>
        <p class="text-secondary mb-0">All your income and expenses in one place.</p>
      </div>
      <button type="button" class="btn btn-brand" @click="openAddForm">
        + Add transaction
      </button>
    </div>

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
            {{ category.name }}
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
        <button
          type="button"
          class="btn btn-outline-secondary"
          :disabled="filteredTransactions.length === 0"
          @click="exportCsv"
        >
          Export CSV
        </button>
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
      @edit="openEditForm"
      @remove="openDeleteForm"
    />
    <EmptyState v-else>No transactions match your filters.</EmptyState>

    <ModalDialog
      :open="showModal"
      :title="editingTransaction ? 'Edit transaction' : 'Add transaction'"
      @close="showModal = false"
    >
      <TransactionForm
        :key="editingTransaction?.id ?? 'new'"
        :transaction="editingTransaction"
        @save="handleSave"
        @cancel="showModal = false"
      />
    </ModalDialog>

    <ConfirmDialog
      :open="deletingTransaction !== null"
      title="Delete transaction"
      :message="deleteMessage"
      @confirm="confirmDelete"
      @cancel="deletingTransaction = null"
    />
  </div>
</template>