import { isIsoDate } from '@/shared/lib/dates'
import { round2 } from '@/shared/lib/number'
import { readText, type ValidationResult } from '@/shared/lib/validation'
import type { WorkLog, WorkLogDraft } from '../types'

export function validateWorkLog(input: unknown): ValidationResult<WorkLogDraft> {
  if (!input || typeof input !== 'object') return { ok: false, errors: { form: 'required' } }
  const body = input as Record<string, unknown>
  const errors: Record<string, string> = {}
  const date = typeof body.date === 'string' ? body.date : ''
  if (!isIsoDate(date)) errors.date = 'invalidDate'

  const hours = typeof body.hours === 'number' ? body.hours : Number(body.hours)
  if (!Number.isFinite(hours) || hours < 0 || hours > 24) errors.hours = 'invalidHours'

  const painPoints = readText(body.painPoints ?? '', 'painPoints', errors)
  const learned = readText(body.learned ?? '', 'learned', errors)
  const notes = readText(body.notes ?? '', 'notes', errors)
  if (Object.keys(errors).length > 0) return { ok: false, errors }

  return {
    ok: true,
    value: { date, hours: round2(hours), painPoints, learned, notes },
  }
}

export function insertWorkLog(entries: WorkLog[], entry: WorkLog): WorkLog[] {
  return [entry, ...entries.filter((item) => item.id !== entry.id && item.date !== entry.date)].sort((a, b) =>
    b.date.localeCompare(a.date),
  )
}

export function upsertWorkLog(entries: WorkLog[], draft: WorkLogDraft, now = new Date().toISOString()): WorkLog[] {
  const existing = entries.find((entry) => entry.date === draft.date)
  const next: WorkLog = existing
    ? { ...existing, ...draft, id: existing.id, createdAt: existing.createdAt, updatedAt: now }
    : { ...draft, id: crypto.randomUUID(), createdAt: now, updatedAt: now }
  return insertWorkLog(entries, next)
}
