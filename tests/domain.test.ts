import { describe, expect, it } from 'vitest'
import { buildMonthComparisons } from '@/domains/earnings/services/comparison'
import type { MonthlyEarning } from '@/domains/earnings/types'
import { buildReminderEmail } from '@/domains/notifications/services/reminder-email'
import { shouldSendDailyEmail, zonedNow } from '@/domains/notifications/services/schedule'
import type { NotificationSettings } from '@/domains/notifications/types'
import { summarizeMonth } from '@/domains/routine/services/summary'
import { upsertWorkLog, validateWorkLog } from '@/domains/work-log/services/work-log'
import type { WorkLog } from '@/domains/work-log/types'
import { shiftIsoDate } from '@/shared/lib/dates'

const draft = {
  date: '2026-11-27',
  hours: 1.5,
  painPoints: 'Slow build',
  learned: 'Keep tokens in one file',
  notes: '',
}

function settings(overrides: Partial<NotificationSettings> = {}): NotificationSettings {
  return {
    enabled: true,
    email: 'ada@example.com',
    sendAt: '09:00',
    timezone: 'UTC',
    locale: 'en-US',
    lastSentOn: null,
    ...overrides,
  }
}

describe('work log', () => {
  it('keeps a single entry per day and the original created time', () => {
    const first = upsertWorkLog([], draft, '2026-11-27T10:00:00.000Z')
    const second = upsertWorkLog(first, { ...draft, hours: 2 }, '2026-11-28T10:00:00.000Z')
    expect(second).toHaveLength(1)
    expect(second[0]?.hours).toBe(2)
    expect(second[0]?.createdAt).toBe(first[0]?.createdAt)
    expect(second[0]?.updatedAt).toBe('2026-11-28T10:00:00.000Z')
  })

  it('rejects hours above 24', () => {
    const parsed = validateWorkLog({ ...draft, hours: 30 })
    expect(parsed.ok).toBe(false)
    if (!parsed.ok) expect(parsed.errors.hours).toBe('invalidHours')
  })
})

describe('earnings comparison', () => {
  it('splits a month by currency and rounds the hour total', () => {
    const logs: WorkLog[] = [
      { ...draft, id: 'a', date: '2026-11-02', hours: 1.1, createdAt: '', updatedAt: '' },
      { ...draft, id: 'b', date: '2026-11-03', hours: 2.2, createdAt: '', updatedAt: '' },
    ]
    const earnings: MonthlyEarning[] = [
      { id: 'usd', month: '2026-11', amount: 100, currency: 'USD', source: 'Salary', createdAt: '' },
      { id: 'brl', month: '2026-11', amount: 50, currency: 'BRL', source: 'Extra', createdAt: '' },
    ]
    const rows = buildMonthComparisons(logs, earnings)
    expect(rows).toHaveLength(2)
    expect(rows.every((row) => row.hours === 3.3)).toBe(true)
    expect(rows.find((row) => row.currency === 'USD')?.hourlyRate).toBe(30.3)
    expect(summarizeMonth(rows).kind).toBe('mixed')
  })

  it('leaves the rate empty when a month has hours and no payment', () => {
    const rows = buildMonthComparisons(
      [{ ...draft, id: 'a', createdAt: '', updatedAt: '' }],
      [],
    )
    expect(rows[0]).toMatchObject({ currency: null, earnings: 0, hourlyRate: null })
    expect(summarizeMonth(rows).kind).toBe('none')
  })
})

describe('daily reminder schedule', () => {
  it('reads the zoned clock and sends only inside the window', () => {
    expect(zonedNow('UTC', new Date('2026-11-27T09:01:00.000Z'))).toEqual({
      date: '2026-11-27',
      minutes: 541,
    })
    const now = { date: '2026-11-27', minutes: 541 }
    expect(shouldSendDailyEmail(settings(), now)).toBe(true)
    expect(shouldSendDailyEmail(settings(), { date: '2026-11-27', minutes: 542 })).toBe(false)
    expect(shouldSendDailyEmail(settings({ lastSentOn: '2026-11-27' }), now)).toBe(false)
    expect(shouldSendDailyEmail(settings({ enabled: false }), now)).toBe(false)
  })

  it('steps back across month boundaries', () => {
    expect(shiftIsoDate('2026-03-01', -1)).toBe('2026-02-28')
    expect(shiftIsoDate('2026-01-01', -1)).toBe('2025-12-31')
  })

  it('marks a test email in the subject', () => {
    const message = buildReminderEmail({
      locale: 'pt-BR',
      appUrl: 'http://localhost:5173',
      yesterday: '2026-11-26',
      yesterdayHours: null,
      test: true,
    })
    expect(message.subject).toBe('[Test] Hora de começar a rotina Dawn')
    expect(message.text).toContain('ainda não tem registro')
  })
})
