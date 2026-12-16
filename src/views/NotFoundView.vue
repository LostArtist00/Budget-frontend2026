<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div>
    <h1 class="h3 mb-1">Page not found</h1>
    <p class="text-secondary mb-4">This address doesn't exist in Coinly.</p>

    <div class="card shadow-sm">
      <div class="card-body text-center py-5">
        <p class="mb-3">The page you are looking for was moved or never existed.</p>
        <RouterLink to="/" class="btn btn-brand">Back to dashboard</RouterLink>
      </div>
    </div>
  </div>
</template>