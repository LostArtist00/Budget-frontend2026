<script setup lang="ts">
defineProps<{
  label: string
  value: string
  valueClass?: string
}>()
</script>

<template>
  <div class="card shadow-sm h-100">
    <div class="card-body">
      <div class="text-secondary small mb-1">{{ label }}</div>
      <div class="fs-4 fw-bold" :class="valueClass">{{ value }}</div>
    </div>
  </div>
</template>