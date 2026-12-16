<script setup lang="ts">
import ModalDialog from './ModalDialog.vue'

const props = withDefaults(
  defineProps<{
    open: boolean
    title: string
    message: string
    confirmText?: string
    confirmClass?: string
  }>(),
  { confirmClass: 'btn-danger' },
)

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()
</script>

<template>
  <ModalDialog :open="open" :title="title" @close="emit('cancel')">
    <p class="mb-4">{{ message }}</p>
    <div class="d-flex justify-content-end gap-2">
      <button type="button" class="btn btn-outline-secondary" @click="emit('cancel')">
        Cancel
      </button>
      <button type="button" :class="['btn', props.confirmClass]" @click="emit('confirm')">
        {{ confirmText || 'Delete' }}
      </button>
    </div>
  </ModalDialog>
</template>