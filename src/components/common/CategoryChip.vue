<script setup lang="ts">
import type { Category } from '@/types'

defineProps<{
  category?: Category
}>()
</script>

<template>
  <span
    v-if="category"
    class="chip"
    :style="{ backgroundColor: category.color + '1a', color: category.color }"
  >
    <span class="dot"></span>
    {{ category.name }}
  </span>
  <span v-else class="chip chip-plain">Uncategorized</span>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  white-space: nowrap;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: currentColor;
}

.chip-plain {
  background-color: var(--bs-tertiary-bg);
  color: var(--bs-secondary-color);
}
</style>