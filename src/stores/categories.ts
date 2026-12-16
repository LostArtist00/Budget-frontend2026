import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Category } from '@/types'
import { createSeedCategories } from '@/data/seedData'
import { useTransactionsStore } from './transactions'

export const OTHER_CATEGORY_ID = 'cat-other'

export const useCategoriesStore = defineStore('categories', () => {
  const items = ref<Category[]>(createSeedCategories())

  // id lookup map, faster then .find()
  const byId = computed(() => {
    const map: Record<string, Category> = {}
    for (const category of items.value) map[category.id] = category
    return map
  })

  function get(id: string | null): Category | undefined {
    return id ? byId.value[id] : undefined
  }

  function add(data: Omit<Category, 'id'>) {
    items.value.push({ ...data, id: crypto.randomUUID() })
  }

  function update(id: string, changes: Omit<Category, 'id'>) {
    const category = byId.value[id]
    if (category) Object.assign(category, changes)
  }

  function remove(id: string) {
    // "Other" is the fallback target, it must never be deleted
    if (id === OTHER_CATEGORY_ID) return
    useTransactionsStore().moveToCategory(id, OTHER_CATEGORY_ID)
    items.value = items.value.filter((c) => c.id !== id)
  }

  function restoreDemoData() {
    items.value = createSeedCategories()
  }

  // used by backup import
  function replaceAll(next: Category[]) {
    items.value = next
  }

  return { items, byId, get, add, update, remove, restoreDemoData, replaceAll }
})