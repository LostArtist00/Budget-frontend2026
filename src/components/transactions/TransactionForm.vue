<script setup lang="ts">
import { computed, reactive } from 'vue'
import type { Transaction, TransactionType } from '@/types'
import { useCategoriesStore } from '@/stores/categories'
import { useDateFormat } from '@/composables/useDateFormat'

const props = defineProps<{
  transaction: Transaction | null
}>()

const emit = defineEmits<{
  save: [data: Omit<Transaction, 'id'>]
  cancel: []
}>()

const categories = useCategoriesStore()
const { today } = useDateFormat()

// amount must be a plain number, "12abc" and "-5" are rejected
const AMOUNT_PATTERN = /^\d+([.,]\d{1,2})?$/

const form = reactive<{
  type: TransactionType
  amount: string
  description: string
  categoryId: string
  date: string
}>({
  type: props.transaction?.type ?? 'expense',
  amount: props.transaction ? String(props.transaction.amount) : '',
  description: props.transaction?.description ?? '',
  categoryId: props.transaction?.categoryId ?? categories.items[0]?.id ?? '',
  date: props.transaction?.date ?? today(),
})

const amount = computed(() => parseFloat(form.amount.replace(',', '.')))

const isValid = computed(() => {
  return (
    AMOUNT_PATTERN.test(form.amount.trim()) &&
    amount.value > 0 &&
    form.description.trim() !== '' &&
    form.categoryId !== '' &&
    form.date !== ''
  )
})

function submit() {
  if (!isValid.value) return
  emit('save', {
    type: form.type,
    amount: Math.round(amount.value * 100) / 100,
    description: form.description.trim(),
    categoryId: form.categoryId,
    date: form.date,
  })
}
</script>

<template>
  <form @submit.prevent="submit">
    <div class="mb-3">
      <label class="form-label" for="tx-type">Type</label>
      <select id="tx-type" v-model="form.type" class="form-select">
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
    </div>

    <div class="mb-3">
      <label class="form-label" for="tx-amount">Amount</label>
      <input
        id="tx-amount"
        v-model="form.amount"
        type="text"
        inputmode="decimal"
        class="form-control"
        placeholder="0.00"
      >
    </div>

    <div class="mb-3">
      <label class="form-label" for="tx-description">Description</label>
      <input
        id="tx-description"
        v-model="form.description"
        type="text"
        class="form-control"
        placeholder="What was it for?"
      >
    </div>

    <div class="mb-3">
      <label class="form-label" for="tx-category">Category</label>
      <select id="tx-category" v-model="form.categoryId" class="form-select">
        <option v-for="category in categories.items" :key="category.id" :value="category.id">
          {{ category.name }}
        </option>
      </select>
    </div>

    <div class="mb-4">
      <label class="form-label" for="tx-date">Date</label>
      <input id="tx-date" v-model="form.date" type="date" class="form-control">
    </div>

    <div class="d-flex justify-content-end gap-2">
      <button type="button" class="btn btn-outline-secondary" @click="emit('cancel')">
        Cancel
      </button>
      <button type="submit" class="btn btn-brand" :disabled="!isValid">
        {{ transaction ? 'Save changes' : 'Add transaction' }}
      </button>
    </div>
  </form>
</template>