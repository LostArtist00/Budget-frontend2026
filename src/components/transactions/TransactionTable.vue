<script setup lang="ts">
import type { Transaction } from '@/types'
import TransactionRow from './TransactionRow.vue'

const props = defineProps<{
  transactions: Transaction[]
  sortBy: 'date' | 'amount'
  sortDir: 'asc' | 'desc'
}>()

const emit = defineEmits<{
  sort: [field: 'date' | 'amount']
  edit: [transaction: Transaction]
  remove: [transaction: Transaction]
}>()

function ariaSort(field: 'date' | 'amount'): 'ascending' | 'descending' | 'none' {
  if (props.sortBy !== field) return 'none'
  return props.sortDir === 'asc' ? 'ascending' : 'descending'
}
</script>

<template>
  <div class="card shadow-sm">
    <div class="table-responsive">
      <table class="table table-hover align-middle mb-0">
        <thead class="table-light">
          <tr>
            <th scope="col" :aria-sort="ariaSort('date')">
              <button type="button" class="sort-btn" @click="emit('sort', 'date')">
                Date<span v-if="sortBy === 'date'"> {{ sortDir === 'asc' ? '↑' : '↓' }}</span>
              </button>
            </th>
            <th scope="col">Description</th>
            <th scope="col">Category</th>
            <th scope="col" class="text-end" :aria-sort="ariaSort('amount')">
              <button type="button" class="sort-btn w-100 text-end" @click="emit('sort', 'amount')">
                Amount<span v-if="sortBy === 'amount'"> {{ sortDir === 'asc' ? '↑' : '↓' }}</span>
              </button>
            </th>
            <th scope="col"><span class="visually-hidden">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          <TransactionRow
            v-for="transaction in transactions"
            :key="transaction.id"
            :transaction="transaction"
            @edit="emit('edit', $event)"
            @remove="emit('remove', $event)"
          />
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.sort-btn {
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.sort-btn:hover {
  text-decoration: underline;
}
</style>