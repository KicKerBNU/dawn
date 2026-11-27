import { isIsoMonth } from '@/shared/lib/dates'
import { round2 } from '@/shared/lib/number'
import { readText, type ValidationResult } from '@/shared/lib/validation'
import { currencies, type Currency, type EarningDraft, type MonthComparison, type MonthlyEarning } from '../types'
import type { WorkLog } from '@/domains/work-log/types'

function isCurrency(value: unknown): value is Currency {
  return typeof value === 'string' && currencies.includes(value as Currency)
}

export function validateEarning(input: unknown): ValidationResult<EarningDraft> {
  if (!input || typeof input !== 'object') return { ok: false, errors: { form: 'required' } }
  const body = input as Record<string, unknown>
  const errors: Record<string, string> = {}
  const month = typeof body.month === 'string' ? body.month : ''
  if (!isIsoMonth(month)) errors.month = 'invalidMonth'

  const amount = typeof body.amount === 'number' ? body.amount : Number(body.amount)
  if (!Number.isFinite(amount) || amount < 0 || amount > 1_000_000_000) errors.amount = 'invalidAmount'
  if (!isCurrency(body.currency)) errors.currency = 'invalidCurrency'
  const source = readText(body.source ?? '', 'source', errors, 120)
  if (Object.keys(errors).length > 0) return { ok: false, errors }

  return {
    ok: true,
    value: { month, amount: round2(amount), currency: body.currency as Currency, source },
  }
}

export function insertEarning(entries: MonthlyEarning[], earning: MonthlyEarning): MonthlyEarning[] {
  return [earning, ...entries.filter((item) => item.id !== earning.id)].sort(
    (a, b) => b.month.localeCompare(a.month) || b.createdAt.localeCompare(a.createdAt),
  )
}

export function addEarning(entries: MonthlyEarning[], draft: EarningDraft, now = new Date().toISOString()): MonthlyEarning[] {
  return insertEarning(entries, { ...draft, id: crypto.randomUUID(), createdAt: now })
}

export function buildMonthComparisons(logs: WorkLog[], earnings: MonthlyEarning[]): MonthComparison[] {
  const hoursByMonth = new Map<string, number>()
  for (const log of logs) {
    const month = log.date.slice(0, 7)
    hoursByMonth.set(month, (hoursByMonth.get(month) ?? 0) + log.hours)
  }

  const amountByKey = new Map<string, number>()
  for (const earning of earnings) {
    const key = `${earning.month}:${earning.currency}`
    amountByKey.set(key, (amountByKey.get(key) ?? 0) + earning.amount)
  }

  const months = new Set<string>([...hoursByMonth.keys(), ...earnings.map((earning) => earning.month)])
  const rows: MonthComparison[] = []

  for (const month of months) {
    const hours = round2(hoursByMonth.get(month) ?? 0)
    const used = [...new Set(earnings.filter((earning) => earning.month === month).map((earning) => earning.currency))]
    if (used.length === 0) {
      rows.push({ month, currency: null, earnings: 0, hours, hourlyRate: null })
      continue
    }
    for (const currency of used) {
      const amount = round2(amountByKey.get(`${month}:${currency}`) ?? 0)
      rows.push({
        month,
        currency,
        earnings: amount,
        hours,
        hourlyRate: hours > 0 ? round2(amount / hours) : null,
      })
    }
  }

  return rows.sort((a, b) => b.month.localeCompare(a.month) || (a.currency ?? '').localeCompare(b.currency ?? ''))
}
