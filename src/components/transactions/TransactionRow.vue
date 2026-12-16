<script setup lang="ts">
import type { Transaction } from '@/types'
import CategoryChip from '../common/CategoryChip.vue'
import { useCategoriesStore } from '@/stores/categories'
import { useCurrency } from '@/composables/useCurrency'
import { useDateFormat } from '@/composables/useDateFormat'

defineProps<{
  transaction: Transaction
}>()

const emit = defineEmits<{
  edit: [transaction: Transaction]
  remove: [transaction: Transaction]
}>()

const categories = useCategoriesStore()
const { format: formatAmount } = useCurrency()
const { format: formatDate } = useDateFormat()
</script>

<template>
  <tr
    class="clickable"
    title="Click or press Enter to edit"
    tabindex="0"
    @click="emit('edit', transaction)"
    @keydown.enter.self="emit('edit', transaction)"
  >
    <td>{{ formatDate(transaction.date) }}</td>
    <td>{{ transaction.description }}</td>
    <td><CategoryChip :category="categories.get(transaction.categoryId)" /></td>
    <td
      class="text-end fw-semibold"
      :class="transaction.type === 'income' ? 'text-success' : 'text-danger'"
    >
      {{ transaction.type === 'income' ? '+' : '-' }}{{ formatAmount(transaction.amount) }}
    </td>
    <td class="text-end">
      <button
        type="button"
        class="btn btn-sm btn-outline-danger"
        title="Delete"
        aria-label="Delete transaction"
        @click.stop="emit('remove', transaction)"
      >
        ×
      </button>
    </td>
  </tr>
</template>

<style scoped>
.clickable {
  cursor: pointer;
}

/* visible focus ring for keyboard users */
.clickable:focus-visible {
  outline: 2px solid #ec633c;
  outline-offset: -2px;
}
</style>