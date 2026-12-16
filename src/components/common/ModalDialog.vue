<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  open: boolean
  title: string
}>()

const emit = defineEmits<{
  close: []
}>()

// bridge: v-dialog works with v-model, our API with open/close
const model = computed({
  get: () => props.open,
  set: (value: boolean) => {
    if (!value) emit('close')
  },
})
</script>

<template>
  <v-dialog v-model="model" :max-width="480">
    <v-card>
      <v-card-title class="d-flex justify-space-between align-center">
        <span>{{ title }}</span>
        <v-btn icon="mdi-close" variant="text" size="small" @click="emit('close')" />
      </v-card-title>
      <v-card-text>
        <slot v-if="open" />
      </v-card-text>
    </v-card>
  </v-dialog>
</template>