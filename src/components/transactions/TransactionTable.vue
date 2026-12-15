<script setup lang="ts">
import type { Transaction } from '@/types'
import TransactionRow from './TransactionRow.vue'

defineProps<{
  transactions: Transaction[]
  sortBy: 'date' | 'amount'
  sortDir: 'asc' | 'desc'
}>()

const emit = defineEmits<{
  sort: [field: 'date' | 'amount']
  edit: [transaction: Transaction]
  remove: [transaction: Transaction]
}>()
</script>

<template>
  <div class="card shadow-sm">
    <div class="table-responsive">
      <table class="table table-hover align-middle mb-0">
        <thead class="table-light">
          <tr>
            <th class="sortable" @click="emit('sort', 'date')">
              Date<span v-if="sortBy === 'date'"> {{ sortDir === 'asc' ? '↑' : '↓' }}</span>
            </th>
            <th>Description</th>
            <th>Category</th>
            <th class="sortable text-end" @click="emit('sort', 'amount')">
              Amount<span v-if="sortBy === 'amount'"> {{ sortDir === 'asc' ? '↑' : '↓' }}</span>
            </th>
            <th></th>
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
.sortable {
  cursor: pointer;
  user-select: none;
}

.sortable:hover {
  background-color: #e2e8f0;
}
</style>