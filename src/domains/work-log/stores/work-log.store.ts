import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '@/shared/lib/api'
import { insertWorkLog } from '../services/work-log'
import type { WorkLog, WorkLogDraft } from '../types'

export const useWorkLogStore = defineStore('work-log', () => {
  const entries = ref<WorkLog[]>([])

  function hydrate(next: WorkLog[]) {
    entries.value = next
  }

  function entryByDate(date: string) {
    return entries.value.find((entry) => entry.date === date) ?? null
  }

  async function save(draft: WorkLogDraft) {
    const saved = await api<WorkLog>('/api/work-logs', {
      method: 'POST',
      body: JSON.stringify(draft),
    })
    entries.value = insertWorkLog(entries.value, saved)
  }

  async function remove(id: string) {
    await api(`/api/work-logs/${id}`, { method: 'DELETE' })
    entries.value = entries.value.filter((entry) => entry.id !== id)
  }

  return { entries, hydrate, entryByDate, save, remove }
})
