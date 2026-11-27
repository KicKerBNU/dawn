import { isAppLocale } from '@/shared/i18n/types'
import { isEmail, normalizeTime, readText, type ValidationResult } from '@/shared/lib/validation'
import type { NotificationDraft, NotificationSettings } from '../types'

export const SEND_WINDOW_MINUTES = 2

export function minutesFromTime(value: string): number | null {
  const normalized = normalizeTime(value)
  if (!normalized) return null
  const [hour, minute] = normalized.split(':').map(Number)
  return (hour ?? 0) * 60 + (minute ?? 0)
}

export function zonedNow(timeZone: string, date = new Date()): { date: string; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const pick = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? ''
  let hour = Number(pick('hour'))
  if (hour === 24) hour = 0
  return {
    date: `${pick('year')}-${pick('month')}-${pick('day')}`,
    minutes: hour * 60 + Number(pick('minute')),
  }
}

export function shouldSendDailyEmail(
  settings: NotificationSettings,
  now: { date: string; minutes: number },
): boolean {
  if (!settings.enabled || !settings.email) return false
  if (settings.lastSentOn === now.date) return false
  const target = minutesFromTime(settings.sendAt)
  if (target == null) return false
  return now.minutes >= target && now.minutes < target + SEND_WINDOW_MINUTES
}

function isTimeZone(value: string): boolean {
  try {
    Intl.DateTimeFormat('en-US', { timeZone: value })
    return true
  } catch {
    return false
  }
}

export function validateNotification(input: unknown): ValidationResult<NotificationDraft> {
  if (!input || typeof input !== 'object') return { ok: false, errors: { form: 'required' } }
  const body = input as Record<string, unknown>
  const errors: Record<string, string> = {}
  const enabled = body.enabled === true
  const email = readText(body.email ?? '', 'email', errors, 200)
  if (email && !isEmail(email)) errors.email = 'invalidEmail'
  if (enabled && !email) errors.email = 'invalidEmail'

  const sendAt = normalizeTime(typeof body.sendAt === 'string' ? body.sendAt : '')
  if (!sendAt) errors.sendAt = 'invalidTime'

  const timezone = typeof body.timezone === 'string' ? body.timezone : ''
  if (!timezone || !isTimeZone(timezone)) errors.timezone = 'invalidTimeZone'

  const locale = typeof body.locale === 'string' ? body.locale : ''
  if (!isAppLocale(locale)) errors.locale = 'required'
  if (Object.keys(errors).length > 0 || !sendAt || !isAppLocale(locale)) return { ok: false, errors }

  return { ok: true, value: { enabled, email, sendAt, timezone, locale } }
}
