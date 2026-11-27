import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useEarningsStore } from '@/domains/earnings/stores/earnings.store'
import { useNotificationStore } from '@/domains/notifications/stores/notification.store'
import { useWorkLogStore } from '@/domains/work-log/stores/work-log.store'
import { ApiError, api } from '@/shared/lib/api'
import type { DawnData } from '@/shared/types/data'

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const useSessionStore = defineStore('session', () => {
  const ready = ref(false)
  const loading = ref(false)
  const error = ref(false)

  async function load() {
    loading.value = true
    error.value = false
    try {
      let data: DawnData | null = null
      for (let attempt = 0; attempt < 10; attempt += 1) {
        try {
          data = await api<DawnData>('/api/data')
          break
        } catch (cause) {
          const offline = cause instanceof ApiError && cause.status === 0
          if (!offline || attempt === 9) throw cause
          await delay(300)
        }
      }
      if (!data) throw new ApiError(0)
      useWorkLogStore().hydrate(data.workLogs)
      useEarningsStore().hydrate(data.earnings)
      useNotificationStore().hydrate(data.notifications)
      ready.value = true
    } catch {
      error.value = true
    } finally {
      loading.value = false
    }
  }

  return { ready, loading, error, load }
})
