<script setup lang="ts">
import { computed, reactive } from 'vue'
import type { Goal } from '@/types'
import { parseAmount } from '@/utils/amount'

const props = defineProps<{
  goal: Goal | null
}>()

const emit = defineEmits<{
  save: [data: Omit<Goal, 'id' | 'saved'>]
  cancel: []
}>()

const form = reactive({
  name: props.goal?.name ?? '',
  target: props.goal ? String(props.goal.target) : '',
  color: props.goal?.color ?? '#ec633c',
})

const target = computed(() => parseAmount(form.target))

const isValid = computed(() => {
  return form.name.trim() !== '' && target.value !== null && target.value > 0
})

function submit() {
  const value = target.value
  if (!isValid.value || value === null) return
  emit('save', { name: form.name.trim(), target: value, color: form.color })
}
</script>

<template>
  <form @submit.prevent="submit">
    <div class="mb-3">
      <label class="form-label" for="goal-name">Name</label>
      <input
        id="goal-name"
        v-model="form.name"
        type="text"
        class="form-control"
        placeholder="e.g. Comic collection"
      >
    </div>

    <div class="mb-3">
      <label class="form-label" for="goal-target">Target amount</label>
      <input
        id="goal-target"
        v-model="form.target"
        type="text"
        inputmode="decimal"
        class="form-control"
        placeholder="0.00"
      >
    </div>

    <div class="mb-4">
      <label class="form-label" for="goal-color">Color</label>
      <input id="goal-color" v-model="form.color" type="color" class="form-control form-control-color">
    </div>

    <div class="d-flex justify-content-end gap-2">
      <button type="button" class="btn btn-outline-secondary" @click="emit('cancel')">
        Cancel
      </button>
      <button type="submit" class="btn btn-brand" :disabled="!isValid">
        {{ goal ? 'Save changes' : 'Add goal' }}
      </button>
    </div>
  </form>
</template>