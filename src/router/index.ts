import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  // hash history keeps deep links working on GitHub Pages without any server config
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
    },
    {
      path: '/transactions',
      name: 'transactions',
      component: () => import('../views/TransactionsView.vue'),
    },
    {
      path: '/budgets',
      name: 'budgets',
      component: () => import('../views/BudgetsView.vue'),
    },
    {
      path: '/reports',
      name: 'reports',
      component: () => import('../views/ReportsView.vue'),
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('../views/SettingsView.vue'),
    },
    {
      // anything unknown falls back to the dashboard
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

export default router