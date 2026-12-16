<script setup lang="ts">
import { watchEffect } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { useTheme } from 'vuetify'
import { useSnackbar } from '@/composables/useSnackbar'
import { useSettingsStore } from '@/stores/settings'

const { visible, message, color } = useSnackbar()
const settings = useSettingsStore()
const vuetifyTheme = useTheme()

watchEffect(() => {
  document.documentElement.dataset.bsTheme = settings.theme
  vuetifyTheme.change(settings.theme)
})
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand">
        <span>Coin<span class="brand-accent">ly</span></span>
      </div>

      <nav class="side-nav">
        <RouterLink class="side-link" to="/">Dashboard</RouterLink>
        <RouterLink class="side-link" to="/transactions">Transactions</RouterLink>
        <RouterLink class="side-link" to="/budgets">Budgets</RouterLink>
        <RouterLink class="side-link" to="/goals">Goals</RouterLink>
        <RouterLink class="side-link" to="/reports">Reports</RouterLink>
        <RouterLink class="side-link" to="/settings">Settings</RouterLink>
      </nav>

      <v-btn
        :icon="settings.theme === 'light' ? 'mdi-weather-sunny' : 'mdi-weather-night'"
        variant="text"
        class="theme-btn mt-auto"
        :aria-label="settings.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'"
        @click="settings.toggleTheme()"
      />
    </aside>

    <main class="content">
      <RouterView />
    </main>
  </div>

  <v-snackbar v-model="visible" :color="color" timeout="2500">
    {{ message }}
  </v-snackbar>
</template>

<style scoped>
.app-shell {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.sidebar {
  display: flex;
  flex-direction: column;
  width: 230px;
  flex-shrink: 0;
  padding: 1.25rem 0.75rem;
  background-color: #0f102d;
  overflow-y: auto;
}

.brand {
  display: flex;
  align-items: center;
  padding: 0 0.75rem 1.5rem;
  color: #f8fafc;
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.brand-accent {
  color: #ec633c;
}

.side-nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.side-link {
  display: block;
  padding: 0.6rem 0.75rem;
  border-radius: 0.5rem;
  color: #cbd5e1;
  text-decoration: none;
  transition: background-color 0.15s, color 0.15s;
}

.side-link:hover {
  background-color: #1e2145;
  color: #f8fafc;
}

.side-link.router-link-exact-active {
  background-color: #ec633c;
  color: #fff;
  font-weight: 600;
}

.theme-btn {
  color: #cbd5e1;
}

.theme-btn:hover {
  color: #f8fafc;
}

.content {
  flex: 1;
  min-width: 0;
  padding: 2rem;
  overflow-y: auto;
}

/* small screens: sidebar becomes top bar */
@media (max-width: 767px) {
  .app-shell {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    flex-direction: row;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    overflow-x: auto;
  }

  .brand {
    padding: 0;
    white-space: nowrap;
  }

  .side-nav {
    flex-direction: row;
    white-space: nowrap;
  }

  .side-link {
    white-space: nowrap;
  }

  .content {
    padding: 1rem;
  }
}
</style>