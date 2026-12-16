<script setup lang="ts">
import { computed, ref } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { useTransactionsStore } from '@/stores/transactions'
import { useCategoriesStore } from '@/stores/categories'
import { useGoalsStore } from '@/stores/goals'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import { useSnackbar } from '@/composables/useSnackbar'
import { useDateFormat } from '@/composables/useDateFormat'
import { createBackup, downloadBackup, parseBackup } from '@/utils/backup'
import type { Backup } from '@/utils/backup'

const settings = useSettingsStore()
const transactions = useTransactionsStore()
const categories = useCategoriesStore()
const goals = useGoalsStore()

const { show } = useSnackbar()
const { today } = useDateFormat()

// v-model through a writable computed, so the action stays the single place of change
const currency = computed({
  get: () => settings.currency,
  set: (value: string) => settings.setCurrency(value),
})

const pendingAction = ref<'restore' | 'clear' | 'import' | null>(null)
const pendingBackup = ref<Backup | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)

const confirmTitle = computed(() => {
  if (pendingAction.value === 'restore') return 'Restore demo data'
  if (pendingAction.value === 'clear') return 'Clear transactions'
  return 'Import backup'
})

const confirmMessage = computed(() => {
  if (pendingAction.value === 'restore') {
    return 'Replace your current transactions and categories with the demo set?'
  }
  if (pendingAction.value === 'clear') {
    return 'Delete all transactions? Categories will stay, but every transaction will be removed. This cannot be undone.'
  }
  if (pendingAction.value === 'import' && pendingBackup.value) {
    const b = pendingBackup.value
    return `Replace everything with the backup? It contains ${b.transactions.length} transactions, ${b.categories.length} categories and ${b.goals.length} goals. This cannot be undone.`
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
  } else if (pendingAction.value === 'import' && pendingBackup.value) {
    transactions.replaceAll(pendingBackup.value.transactions)
    categories.replaceAll(pendingBackup.value.categories)
    goals.replaceAll(pendingBackup.value.goals)
    show('Backup imported')
  }
  pendingAction.value = null
  pendingBackup.value = null
}

function cancelPending() {
  pendingAction.value = null
  pendingBackup.value = null
}

function exportBackup() {
  downloadBackup(
    `coinly-backup-${today()}.json`,
    createBackup(transactions.items, categories.items, goals.items),
  )
  show('Backup exported')
}

function triggerImport() {
  fileInput.value?.click()
}

async function onImportFile(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  // reset first, so picking the same file twice still fires change
  input.value = ''
  if (!file) return

  const text = await file.text()
  const backup = parseBackup(text)
  if (!backup) {
    show('That file is not a valid Coinly backup')
    return
  }
  pendingBackup.value = backup
  pendingAction.value = 'import'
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
        <button type="button" class="btn btn-outline-secondary" @click="exportBackup">
          Export backup
        </button>
        <button type="button" class="btn btn-outline-secondary" @click="triggerImport">
          Import backup
        </button>
        <input
          ref="fileInput"
          type="file"
          accept=".json,application/json"
          class="d-none"
          aria-label="Choose backup file"
          @change="onImportFile"
        >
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
      :confirm-text="pendingAction === 'restore' ? 'Restore' : pendingAction === 'import' ? 'Import' : 'Delete'"
      :confirm-class="pendingAction === 'clear' ? 'btn-danger' : 'btn-brand'"
      @confirm="confirmAction"
      @cancel="cancelPending"
    />
  </div>
</template>