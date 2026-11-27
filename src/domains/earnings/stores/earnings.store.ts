import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '@/shared/lib/api'
import { insertEarning } from '../services/comparison'
import type { EarningDraft, MonthlyEarning } from '../types'

export const useEarningsStore = defineStore('earnings', () => {
  const entries = ref<MonthlyEarning[]>([])

  function hydrate(next: MonthlyEarning[]) {
    entries.value = next
  }

  async function save(draft: EarningDraft) {
    const saved = await api<MonthlyEarning>('/api/earnings', {
      method: 'POST',
      body: JSON.stringify(draft),
    })
    entries.value = insertEarning(entries.value, saved)
  }

  async function remove(id: string) {
    await api(`/api/earnings/${id}`, { method: 'DELETE' })
    entries.value = entries.value.filter((entry) => entry.id !== id)
  }

  return { entries, hydrate, save, remove }
})
