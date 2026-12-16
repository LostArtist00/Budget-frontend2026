<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Goal } from '@/types'
import { useGoalsStore } from '@/stores/goals'
import { useCurrency } from '@/composables/useCurrency'
import { useSnackbar } from '@/composables/useSnackbar'
import { parseAmount } from '@/utils/amount'
import GoalForm from '@/components/goals/GoalForm.vue'
import ModalDialog from '@/components/common/ModalDialog.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import EmptyState from '@/components/common/EmptyState.vue'

const goals = useGoalsStore()
const { format } = useCurrency()
const { show } = useSnackbar()

const showModal = ref(false)
const editingGoal = ref<Goal | null>(null)

const deletingGoal = ref<Goal | null>(null)

const contributing = ref<Goal | null>(null)
const contributionAmount = ref('')

const cards = computed(() =>
  goals.items.map((goal) => {
    const percent = goal.target > 0 ? Math.min((goal.saved / goal.target) * 100, 100) : 0
    return { goal, percent, reached: goal.saved >= goal.target }
  }),
)

const contributionValid = computed(() => {
  const amount = parseAmount(contributionAmount.value)
  return amount !== null && amount > 0
})

const deleteMessage = computed(() =>
  deletingGoal.value
    ? `Delete "${deletingGoal.value.name}"? Its saved progress will be lost.`
    : '',
)

function openAddForm() {
  editingGoal.value = null
  showModal.value = true
}

function openEditForm(goal: Goal) {
  editingGoal.value = goal
  showModal.value = true
}

function handleSave(data: Omit<Goal, 'id' | 'saved'>) {
  if (editingGoal.value) {
    goals.update(editingGoal.value.id, data)
    show('Goal updated')
  } else {
    goals.add(data)
    show('Goal added')
  }
  showModal.value = false
}

function openContributeForm(goal: Goal) {
  contributing.value = goal
  contributionAmount.value = ''
}

function confirmContribution() {
  const goal = contributing.value
  const amount = parseAmount(contributionAmount.value)
  if (!goal || amount === null || amount <= 0) return

  const wasReached = goal.saved >= goal.target
  goals.contribute(goal.id, amount)
  show(!wasReached && goal.saved >= goal.target ? 'Goal reached!' : 'Money added')
  contributing.value = null
}

function confirmDelete() {
  if (deletingGoal.value) {
    goals.remove(deletingGoal.value.id)
    show('Goal deleted')
  }
  deletingGoal.value = null
}
</script>

<template>
  <div>
    <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-4">
      <div>
        <h1 class="h3 mb-1">Goals</h1>
        <p class="text-secondary mb-0">What are you saving up for?</p>
      </div>
      <button type="button" class="btn btn-brand" @click="openAddForm">
        + Add goal
      </button>
    </div>

    <div v-if="cards.length > 0" class="row g-3">
      <div v-for="card in cards" :key="card.goal.id" class="col-12 col-md-6 col-xl-4">
        <div
          class="card shadow-sm h-100 clickable"
          title="Click to edit"
          @click="openEditForm(card.goal)"
        >
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <div class="d-flex align-items-center gap-2">
                <span class="goal-dot" :style="{ backgroundColor: card.goal.color }"></span>
                <span class="fw-semibold">{{ card.goal.name }}</span>
              </div>
              <div class="d-flex gap-1">
                <button
                  type="button"
                  class="btn btn-sm btn-brand"
                  @click.stop="openContributeForm(card.goal)"
                >
                  + Add money
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-danger"
                  title="Delete goal"
                  aria-label="Delete goal"
                  @click.stop="deletingGoal = card.goal"
                >
                  ×
                </button>
              </div>
            </div>

            <div class="d-flex justify-content-between mb-2">
              <span>{{ format(card.goal.saved) }} saved</span>
              <span class="text-secondary">of {{ format(card.goal.target) }}</span>
            </div>

            <div class="progress" style="height: 8px">
              <div
                class="progress-bar"
                :style="{ width: card.percent + '%', backgroundColor: card.goal.color }"
              ></div>
            </div>

            <div class="d-flex justify-content-between align-items-center mt-2">
              <span class="text-secondary small">{{ Math.round(card.percent) }}%</span>
              <span v-if="card.reached" class="badge text-bg-success">Goal reached!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <EmptyState v-else>No goals yet. Add your first one.</EmptyState>

    <ModalDialog
      :open="showModal"
      :title="editingGoal ? 'Edit goal' : 'Add goal'"
      @close="showModal = false"
    >
      <GoalForm
        :key="editingGoal?.id ?? 'new'"
        :goal="editingGoal"
        @save="handleSave"
        @cancel="showModal = false"
      />
    </ModalDialog>

    <ModalDialog
      :open="contributing !== null"
      :title="contributing ? 'Add money to ' + contributing.name : 'Add money'"
      @close="contributing = null"
    >
      <form @submit.prevent="confirmContribution">
        <div class="mb-3">
          <label class="form-label" for="contribution-amount">Amount</label>
          <input
            id="contribution-amount"
            v-model="contributionAmount"
            type="text"
            inputmode="decimal"
            class="form-control"
            placeholder="0.00"
          >
        </div>
        <div class="d-flex justify-content-end gap-2">
          <button type="button" class="btn btn-outline-secondary" @click="contributing = null">
            Cancel
          </button>
          <button type="submit" class="btn btn-brand" :disabled="!contributionValid">
            Add money
          </button>
        </div>
      </form>
    </ModalDialog>

    <ConfirmDialog
      :open="deletingGoal !== null"
      title="Delete goal"
      :message="deleteMessage"
      @confirm="confirmDelete"
      @cancel="deletingGoal = null"
    />
  </div>
</template>

<style scoped>
.clickable {
  cursor: pointer;
}

.goal-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  flex-shrink: 0;
}
</style>