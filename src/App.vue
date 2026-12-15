<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand">
        <span>💰</span>
        <span>Coinly</span>
      </div>

      <nav class="side-nav">
        <RouterLink class="side-link" to="/">📊 Dashboard</RouterLink>
        <RouterLink class="side-link" to="/transactions">💸 Transactions</RouterLink>
        <RouterLink class="side-link" to="/budgets">🎯 Budgets</RouterLink>
        <RouterLink class="side-link" to="/reports">📈 Reports</RouterLink>
        <RouterLink class="side-link" to="/settings">⚙️ Settings</RouterLink>
      </nav>
    </aside>

    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  display: flex;
  flex-direction: column;
  width: 230px;
  flex-shrink: 0;
  padding: 1.25rem 0.75rem;
  background-color: #1e293b;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 0.75rem 1.5rem;
  color: #f8fafc;
  font-size: 1.3rem;
  font-weight: 700;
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
  background-color: #334155;
  color: #f8fafc;
}

.side-link.router-link-active {
  background-color: #10b981;
  color: #fff;
  font-weight: 600;
}

.content {
  flex: 1;
  min-width: 0;
  padding: 2rem;
}

/* on small screens the sidebar becomes a horizontal top bar */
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