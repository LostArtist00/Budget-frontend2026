import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Goal } from '@/types'
import { createSeedGoals } from '@/data/seedData'

export const useGoalsStore = defineStore('goals', () => {
  const items = ref<Goal[]>(createSeedGoals())

  function add(data: Omit<Goal, 'id' | 'saved'>) {
    items.value.push({ ...data, saved: 0, id: crypto.randomUUID() })
  }

  function update(id: string, changes: Omit<Goal, 'id' | 'saved'>) {
    const goal = items.value.find((g) => g.id === id)
    // saved is only changed by contribute(), editing keeps the progress
    if (goal) Object.assign(goal, changes)
  }

  function remove(id: string) {
    items.value = items.value.filter((g) => g.id !== id)
  }

  function contribute(id: string, amount: number) {
    const goal = items.value.find((g) => g.id === id)
    if (goal) goal.saved += amount
  }

  function restoreDemoData() {
    items.value = createSeedGoals()
  }

  // used by backup import
  function replaceAll(next: Goal[]) {
    items.value = next
  }

  return { items, add, update, remove, contribute, restoreDemoData, replaceAll }
})