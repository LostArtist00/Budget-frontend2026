<script setup lang="ts">
import { computed, reactive } from 'vue'
import type { Category } from '@/types'
import { parseAmount } from '@/utils/amount'

const props = defineProps<{
  category: Category | null
}>()

const emit = defineEmits<{
  save: [data: Omit<Category, 'id'>]
  cancel: []
}>()

const form = reactive<{
  name: string
  color: string
  monthlyLimit: string
}>({
  name: props.category?.name ?? '',
  color: props.category?.color ?? '#64748b',
  monthlyLimit: props.category?.monthlyLimit != null ? String(props.category.monthlyLimit) : '',
})

const limit = computed(() => parseAmount(form.monthlyLimit))

const isValid = computed(() => {
  const limitFilled = form.monthlyLimit.trim() !== ''
  return form.name.trim() !== '' && (!limitFilled || limit.value !== null)
})

function submit() {
  if (!isValid.value) return
  const value = limit.value
  emit('save', {
    name: form.name.trim(),
    color: form.color,
    monthlyLimit: value !== null && value > 0 ? value : null,
  })
}
</script>

<template>
  <form @submit.prevent="submit">
    <div class="mb-3">
      <label class="form-label" for="cat-name">Name</label>
      <input
        id="cat-name"
        v-model="form.name"
        type="text"
        class="form-control"
        placeholder="e.g. Food"
      >
    </div>

    <div class="mb-3">
      <label class="form-label" for="cat-color">Color</label>
      <input id="cat-color" v-model="form.color" type="color" class="form-control form-control-color">
    </div>

    <div class="mb-4">
      <label class="form-label" for="cat-limit">Monthly limit</label>
      <input
        id="cat-limit"
        v-model="form.monthlyLimit"
        type="text"
        inputmode="decimal"
        class="form-control"
        placeholder="Empty = no limit"
      >
    </div>

    <div class="d-flex justify-content-end gap-2">
      <button type="button" class="btn btn-outline-secondary" @click="emit('cancel')">
        Cancel
      </button>
      <button type="submit" class="btn btn-brand" :disabled="!isValid">
        {{ category ? 'Save changes' : 'Add category' }}
      </button>
    </div>
  </form>
</template>