import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '@/shared/lib/api'
import { defaultNotifications } from '../services/defaults'
import type { HealthStatus, NotificationDraft, NotificationSettings } from '../types'

export const useNotificationStore = defineStore('notifications', () => {
  const settings = ref<NotificationSettings>(defaultNotifications())
  const health = ref<HealthStatus | null>(null)

  function hydrate(next: NotificationSettings) {
    const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone
    settings.value = {
      ...next,
      timezone: !next.email && next.timezone === 'UTC' && browserZone ? browserZone : next.timezone,
    }
  }

  async function save(draft: NotificationDraft) {
    settings.value = await api<NotificationSettings>('/api/notifications', {
      method: 'PUT',
      body: JSON.stringify(draft),
    })
  }

  async function sendTest() {
    await api('/api/notifications/send', { method: 'POST' })
  }

  async function loadHealth() {
    health.value = await api<HealthStatus>('/api/health')
  }

  return { settings, health, hydrate, save, sendTest, loadHealth }
})
