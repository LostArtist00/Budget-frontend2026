<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useTransactionsStore } from '@/stores/transactions'
import { useCategoriesStore } from '@/stores/categories'
import { useGoalsStore } from '@/stores/goals'
import { useCurrency } from '@/composables/useCurrency'
import { useDateFormat } from '@/composables/useDateFormat'
import StatCard from '@/components/common/StatCard.vue'
import CategoryChip from '@/components/common/CategoryChip.vue'

const transactions = useTransactionsStore()
const categories = useCategoriesStore()
const goals = useGoalsStore()
const { format } = useCurrency()
const { format: formatDate } = useDateFormat()

const goalProgress = computed(() =>
  goals.items.map((goal) => ({
    ...goal,
    percent: goal.target > 0 ? Math.min((goal.saved / goal.target) * 100, 100) : 0,
  })),
)

const goalsReached = computed(
  () => goalProgress.value.filter((goal) => goal.saved >= goal.target).length,
)
</script>

<template>
  <div>
    <h1 class="h3 mb-1">Dashboard</h1>
    <p class="text-secondary mb-4">Your money at a glance.</p>

    <div class="row g-3 mb-4">
      <div class="col-12 col-sm-6 col-xl-3">
        <StatCard label="Balance" :value="format(transactions.balance)" />
      </div>
      <div class="col-12 col-sm-6 col-xl-3">
        <StatCard
          label="Total income"
          :value="format(transactions.totalIncome)"
          value-class="text-success"
        />
      </div>
      <div class="col-12 col-sm-6 col-xl-3">
        <StatCard
          label="Total expenses"
          :value="format(transactions.totalExpenses)"
          value-class="text-danger"
        />
      </div>
      <div class="col-12 col-sm-6 col-xl-3">
        <StatCard label="Spent this month" :value="format(transactions.spentThisMonth)" />
      </div>
    </div>

    <div class="card shadow-sm mb-4">
      <div class="card-header bg-white d-flex justify-content-between align-items-center py-3">
        <span class="fw-semibold">
          Savings goals
          <span v-if="goalProgress.length > 0" class="text-secondary fw-normal small">
            {{ goalsReached }} of {{ goalProgress.length }} reached
          </span>
        </span>
        <RouterLink to="/goals">View goals</RouterLink>
      </div>
      <div v-if="goalProgress.length > 0" class="card-body">
        <div v-for="goal in goalProgress" :key="goal.id" class="mb-3">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="fw-semibold">{{ goal.name }}</span>
            <span class="text-secondary small">
              {{ format(goal.saved) }} of {{ format(goal.target) }}
            </span>
          </div>
          <div class="progress" style="height: 8px">
            <div
              class="progress-bar"
              :style="{ width: goal.percent + '%', backgroundColor: goal.color }"
              role="progressbar"
              :aria-valuenow="Math.round(goal.percent)"
              aria-valuemin="0"
              aria-valuemax="100"
              :aria-label="`${goal.name} progress`"
            ></div>
          </div>
        </div>
      </div>
      <div v-else class="card-body text-center text-secondary">
        No savings goals yet. <RouterLink to="/goals">Create one</RouterLink>
      </div>
    </div>

    <div class="card shadow-sm">
      <div class="card-header bg-white d-flex justify-content-between align-items-center py-3">
        <span class="fw-semibold">Recent transactions</span>
        <RouterLink to="/transactions">View all →</RouterLink>
      </div>

      <ul v-if="transactions.recent.length > 0" class="list-group list-group-flush">
        <li
          v-for="transaction in transactions.recent"
          :key="transaction.id"
          class="list-group-item d-flex justify-content-between align-items-center gap-2"
        >
          <div>
            <div class="fw-semibold">{{ transaction.description }}</div>
            <small class="text-secondary">{{ formatDate(transaction.date) }}</small>
          </div>
          <div class="d-flex align-items-center gap-3">
            <CategoryChip :category="categories.get(transaction.categoryId)" />
            <span
              class="fw-semibold"
              :class="transaction.type === 'income' ? 'text-success' : 'text-danger'"
            >
              {{ transaction.type === 'income' ? '+' : '-' }}{{ format(transaction.amount) }}
            </span>
          </div>
        </li>
      </ul>
      <p v-else class="text-secondary text-center py-4 mb-0">No transactions yet.</p>
    </div>
  </div>
</template>
