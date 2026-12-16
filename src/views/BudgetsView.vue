<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Category } from '@/types'
import { useCategoriesStore, OTHER_CATEGORY_ID } from '@/stores/categories'
import { useTransactionsStore } from '@/stores/transactions'
import { useSettingsStore } from '@/stores/settings'
import { useCurrency } from '@/composables/useCurrency'
import CategoryForm from '@/components/categories/CategoryForm.vue'
import ModalDialog from '@/components/common/ModalDialog.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { useSnackbar } from '@/composables/useSnackbar'

const categories = useCategoriesStore()
const transactions = useTransactionsStore()
const settings = useSettingsStore()
const { format } = useCurrency()

const { show } = useSnackbar()

// total monthly budget: spent vs one simple cap for everything
const monthSpent = computed(() => transactions.spentThisMonth)
const monthLimit = computed(() => settings.monthlyLimit)
const monthPercent = computed(() =>
  monthLimit.value !== null && monthLimit.value > 0
    ? Math.min((monthSpent.value / monthLimit.value) * 100, 100)
    : 0,
)
const monthOverBudget = computed(
  () => monthLimit.value !== null && monthSpent.value > monthLimit.value,
)

// v-model on a number input casts to number at runtime, hence string | number
const limitInput = ref<string | number>(
  monthLimit.value !== null ? String(monthLimit.value) : '',
)

function saveMonthlyLimit() {
  const trimmed = String(limitInput.value).trim()
  if (trimmed === '') {
    settings.setMonthlyLimit(null)
    limitInput.value = ''
    show('Monthly limit removed')
    return
  }
  const value = Number(trimmed)
  if (!Number.isFinite(value) || value <= 0) {
    show('Enter a positive number, or leave empty to remove the limit')
    return
  }
  settings.setMonthlyLimit(value)
  show('Monthly limit saved')
}

const showModal = ref(false)
const editingCategory = ref<Category | null>(null)

const deletingCategory = ref<Category | null>(null)

const cards = computed(() =>
  categories.items.map((category) => {
    const spent = transactions.spendingThisMonth[category.id] ?? 0
    const limit = category.monthlyLimit
    const percent = limit !== null && limit > 0 ? Math.min((spent / limit) * 100, 100) : 0
    return {
      category,
      spent,
      limit,
      percent,
      overBudget: limit !== null && spent > limit,
    }
  }),
)

const deleteMessage = computed(() =>
  deletingCategory.value
    ? `Delete "${deletingCategory.value.name}"? Its transactions will be moved to "Other".`
    : '',
)

function barClass(percent: number): string {
  if (percent >= 100) return 'bg-danger'
  if (percent >= 75) return 'bg-warning'
  return 'bg-success'
}

function openAddForm() {
  editingCategory.value = null
  showModal.value = true
}

function openEditForm(category: Category) {
  editingCategory.value = category
  showModal.value = true
}

function handleSave(data: Omit<Category, 'id'>) {
  if (editingCategory.value) {
    categories.update(editingCategory.value.id, data)
    show('Category updated')
  } else {
    categories.add(data)
    show('Category added')
  }
  showModal.value = false
}

function openDeleteForm(category: Category) {
  deletingCategory.value = category
}

function confirmDelete() {
  if (deletingCategory.value) {
    categories.remove(deletingCategory.value.id)
    show('Category deleted')
  }
  deletingCategory.value = null
}
</script>

<template>
  <div>
    <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-4">
      <div>
        <h1 class="h3 mb-1">Budgets</h1>
        <p class="text-secondary mb-0">Monthly limits per category and how much you have spent.</p>
      </div>
      <button type="button" class="btn btn-brand" @click="openAddForm">
        + Add category
      </button>
    </div>

    <div class="card shadow-sm mb-4">
      <div class="card-body">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
          <span class="fw-semibold">Total monthly budget</span>
          <div class="d-flex align-items-center gap-2">
            <input
              v-model="limitInput"
              type="number"
              min="0"
              step="any"
              class="form-control form-control-sm"
              style="width: 130px"
              placeholder="No limit"
              aria-label="Total monthly limit"
              @keydown.enter="saveMonthlyLimit"
            >
            <button type="button" class="btn btn-sm btn-brand" @click="saveMonthlyLimit">
              Set
            </button>
          </div>
        </div>

        <div class="d-flex justify-content-between mb-2">
          <span>{{ format(monthSpent) }} spent</span>
          <span v-if="monthLimit" class="text-secondary">of {{ format(monthLimit) }}</span>
          <span v-else class="text-secondary">no limit set</span>
        </div>

        <div v-if="monthLimit" class="progress" style="height: 8px">
          <div
            class="progress-bar"
            :class="barClass(monthPercent)"
            :style="{ width: monthPercent + '%' }"
          ></div>
        </div>
        <div v-if="monthLimit" class="mt-1 text-end">
          <span class="text-secondary small">{{ Math.round(monthPercent) }}%</span>
        </div>

        <div v-if="monthOverBudget" class="mt-2">
          <span class="badge text-bg-danger">Over budget!</span>
        </div>
      </div>
    </div>

    <div v-if="cards.length > 0" class="row g-3">
      <div v-for="card in cards" :key="card.category.id" class="col-12 col-md-6 col-xl-4">
        <div
          class="card shadow-sm h-100 clickable"
          title="Click to edit"
          @click="openEditForm(card.category)"
        >
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <div class="d-flex align-items-center gap-2">
                <span class="cat-dot" :style="{ backgroundColor: card.category.color }"></span>
                <span class="fw-semibold">{{ card.category.name }}</span>
              </div>
              <button
                v-if="card.category.id !== OTHER_CATEGORY_ID"
                type="button"
                class="btn btn-sm btn-outline-danger"
                title="Delete category"
                aria-label="Delete category"
                @click.stop="openDeleteForm(card.category)"
              >
                ×
              </button>
            </div>

            <div class="d-flex justify-content-between mb-2">
              <span>{{ format(card.spent) }} spent</span>
              <span v-if="card.limit" class="text-secondary">of {{ format(card.limit) }}</span>
              <span v-else class="text-secondary">no limit</span>
            </div>

            <div v-if="card.limit" class="progress" style="height: 8px">
              <div
                class="progress-bar"
                :class="barClass(card.percent)"
                :style="{ width: card.percent + '%' }"
              ></div>
            </div>
            <div v-if="card.limit" class="mt-1 text-end">
              <span class="text-secondary small">{{ Math.round(card.percent) }}%</span>
            </div>

            <div v-if="card.overBudget" class="mt-2">
              <span class="badge text-bg-danger">Over budget!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <EmptyState v-else>No categories yet. Add your first one.</EmptyState>

    <ModalDialog
      :open="showModal"
      :title="editingCategory ? 'Edit category' : 'Add category'"
      @close="showModal = false"
    >
      <CategoryForm
        :key="editingCategory?.id ?? 'new'"
        :category="editingCategory"
        @save="handleSave"
        @cancel="showModal = false"
      />
    </ModalDialog>

    <ConfirmDialog
      :open="deletingCategory !== null"
      title="Delete category"
      :message="deleteMessage"
      @confirm="confirmDelete"
      @cancel="deletingCategory = null"
    />
  </div>
</template>

<style scoped>
.clickable {
  cursor: pointer;
}

.cat-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  flex-shrink: 0;
}
</style>