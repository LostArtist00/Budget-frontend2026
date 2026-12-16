<script setup lang="ts">
import { computed } from 'vue'
import { useTransactionsStore } from '@/stores/transactions'
import { useCategoriesStore } from '@/stores/categories'
import { useCurrency } from '@/composables/useCurrency'
import StatCard from '@/components/common/StatCard.vue'

const transactions = useTransactionsStore()
const categories = useCategoriesStore()
const { format } = useCurrency()

const netThisMonth = computed(() => transactions.incomeThisMonth - transactions.spentThisMonth)

const categoryRows = computed(() => {
  const rows = categories.items
    .map((category) => ({
      category,
      spent: transactions.spendingThisMonth[category.id] ?? 0,
    }))
    .filter((row) => row.spent > 0)
    .sort((a, b) => b.spent - a.spent)

  const max = rows[0]?.spent ?? 0

  return rows.map((row) => ({
    ...row,
    percent: max > 0 ? (row.spent / max) * 100 : 0,
  }))
})

const pie = computed(() => {
  const total = categoryRows.value.reduce((sum, row) => sum + row.spent, 0)
  let offset = 0
  const stops: string[] = []
  for (const row of categoryRows.value) {
    const start = offset
    offset += (row.spent / total) * 100
    stops.push(`${row.category.color} ${start.toFixed(2)}% ${offset.toFixed(2)}%`)
  }
  return {
    total,
    background: `conic-gradient(${stops.join(', ')})`,
    slices: categoryRows.value.map((row) => ({
      ...row,
      share: Math.round((row.spent / total) * 100),
    })),
  }
})
</script>

<template>
  <div>
    <h1 class="h3 mb-1">Reports</h1>
    <p class="text-secondary mb-4">How this month is looking.</p>

    <div class="row g-3 mb-4">
      <div class="col-12 col-md-4">
        <StatCard
          label="Income this month"
          :value="format(transactions.incomeThisMonth)"
          value-class="text-success"
        />
      </div>
      <div class="col-12 col-md-4">
        <StatCard
          label="Expenses this month"
          :value="format(transactions.spentThisMonth)"
          value-class="text-danger"
        />
      </div>
      <div class="col-12 col-md-4">
        <StatCard
          label="Net this month"
          :value="format(netThisMonth)"
          :value-class="netThisMonth >= 0 ? 'text-success' : 'text-danger'"
        />
      </div>
    </div>

    <div class="row g-3">
      <div class="col-12 col-lg-5">
        <div class="card shadow-sm h-100">
          <div class="card-header bg-white py-3">
            <span class="fw-semibold">Spending split</span>
          </div>
          <div class="card-body">
            <div v-if="pie.total > 0" class="pie-wrap">
              <div class="pie" :style="{ background: pie.background }"></div>
              <ul class="list-unstyled pie-legend mb-0">
                <li v-for="slice in pie.slices" :key="slice.category.id">
                  <span class="cat-dot" :style="{ backgroundColor: slice.category.color }"></span>
                  <span class="flex-grow-1">{{ slice.category.name }}</span>
                  <span class="text-secondary">{{ slice.share }}%</span>
                </li>
              </ul>
            </div>
            <p v-else class="text-secondary text-center py-4 mb-0">
              No spending recorded this month.
            </p>
          </div>
        </div>
      </div>

      <div class="col-12 col-lg-7">
        <div class="card shadow-sm h-100">
          <div class="card-header bg-white py-3">
            <span class="fw-semibold">Spending by category</span>
          </div>
          <div class="card-body">
            <div v-if="categoryRows.length > 0">
              <div v-for="row in categoryRows" :key="row.category.id" class="mb-3">
                <div class="d-flex justify-content-between align-items-center mb-1">
                  <span class="d-flex align-items-center gap-2">
                    <span class="cat-dot" :style="{ backgroundColor: row.category.color }"></span>
                    {{ row.category.name }}
                  </span>
                  <span class="fw-semibold">{{ format(row.spent) }}</span>
                </div>
                <div class="progress" style="height: 10px">
                  <div
                    class="progress-bar"
                    :style="{ width: row.percent + '%', backgroundColor: row.category.color }"
                  ></div>
                </div>
              </div>
            </div>
            <p v-else class="text-secondary text-center py-4 mb-0">
              No spending recorded this month.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cat-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
}

.pie-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
}

.pie {
  width: 170px;
  height: 170px;
  margin-inline: auto;
  border-radius: 50%;
  flex-shrink: 0;
  mask: radial-gradient(circle, transparent 55%, #000 56%);
}

.pie-legend {
  flex: 1;
  min-width: 160px;
}

.pie-legend li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.4rem;
}
</style>
