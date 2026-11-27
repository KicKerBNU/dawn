import type { NotificationSettings } from '../types'

export function defaultNotifications(): NotificationSettings {
  return {
    enabled: false,
    email: '',
    sendAt: '09:00',
    timezone: 'UTC',
    locale: 'en-US',
    lastSentOn: null,
  }
}
