<script setup lang="ts">
import { computed, ref } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { useTransactionsStore } from '@/stores/transactions'
import { useCategoriesStore } from '@/stores/categories'
import { useGoalsStore } from '@/stores/goals'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import { useSnackbar } from '@/composables/useSnackbar'

const settings = useSettingsStore()
const transactions = useTransactionsStore()
const categories = useCategoriesStore()
const goals = useGoalsStore()

const { show } = useSnackbar()

// v-model through a writable computed, so the action stays the single place of change
const currency = computed({
  get: () => settings.currency,
  set: (value: string) => settings.setCurrency(value),
})

const pendingAction = ref<'restore' | 'clear' | null>(null)

const confirmTitle = computed(() =>
  pendingAction.value === 'restore' ? 'Restore demo data' : 'Clear transactions',
)

const confirmMessage = computed(() => {
  if (pendingAction.value === 'restore') {
    return 'Replace your current transactions and categories with the demo set?'
  }
  if (pendingAction.value === 'clear') {
    return 'Delete all transactions? Categories will stay, but every transaction will be removed. This cannot be undone.'
  }
  return ''
})

function confirmAction() {
  if (pendingAction.value === 'restore') {
    transactions.restoreDemoData()
    categories.restoreDemoData()
    goals.restoreDemoData()
    show('Demo data restored')
  } else if (pendingAction.value === 'clear') {
    transactions.clearAll()
    show('Transactions cleared')
  }
  pendingAction.value = null
}
</script>

<template>
  <div>
    <h1 class="h3 mb-1">Settings</h1>
    <p class="text-secondary mb-4">Preferences and data management.</p>

    <div class="card shadow-sm mb-3">
      <div class="card-header bg-white py-3">
        <span class="fw-semibold">Preferences</span>
      </div>
      <div class="card-body">
        <label class="form-label" for="currency-select">Currency</label>
        <select id="currency-select" v-model="currency" class="form-select" style="width: 160px">
          <option value="€">€ Euro</option>
          <option value="$">$ Dollar</option>
          <option value="£">£ Pound</option>
        </select>
        <div class="form-text">Used for every amount in the app.</div>
      </div>
    </div>

    <div class="card shadow-sm">
      <div class="card-header bg-white py-3">
        <span class="fw-semibold">Data</span>
      </div>
      <div class="card-body d-flex flex-wrap gap-2">
        <button type="button" class="btn btn-outline-secondary" @click="pendingAction = 'restore'">
          Restore demo data
        </button>
        <button type="button" class="btn btn-outline-danger" @click="pendingAction = 'clear'">
          Clear all transactions
        </button>
      </div>
    </div>

    <ConfirmDialog
      :open="pendingAction !== null"
      :title="confirmTitle"
      :message="confirmMessage"
      :confirm-text="pendingAction === 'restore' ? 'Restore' : 'Delete'"
      :confirm-class="pendingAction === 'restore' ? 'btn-brand' : 'btn-danger'"
      @confirm="confirmAction"
      @cancel="pendingAction = null"
    />
  </div>
</template>