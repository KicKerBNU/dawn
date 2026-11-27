import type { AppLocale } from '@/shared/i18n/types'

export interface NotificationDraft {
  enabled: boolean
  email: string
  sendAt: string
  timezone: string
  locale: AppLocale
}

export interface NotificationSettings extends NotificationDraft {
  lastSentOn: string | null
}

export interface HealthStatus {
  ok: true
  mailConfigured: boolean
}
