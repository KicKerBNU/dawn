import type { Currency, MonthComparison } from '@/domains/earnings/types'

export interface MonthSummary {
  hours: number
  kind: 'none' | 'mixed' | 'single'
  currency: Currency | null
  earnings: number
  hourlyRate: number | null
}

function hasCurrency(row: MonthComparison): row is MonthComparison & { currency: Currency } {
  return row.currency != null
}

export function summarizeMonth(rows: MonthComparison[]): MonthSummary {
  const hours = rows[0]?.hours ?? 0
  const paid = rows.filter(hasCurrency)
  if (paid.length > 1) return { hours, kind: 'mixed', currency: null, earnings: 0, hourlyRate: null }
  const single = paid[0]
  if (single) {
    return {
      hours,
      kind: 'single',
      currency: single.currency,
      earnings: single.earnings,
      hourlyRate: single.hourlyRate,
    }
  }
  return { hours, kind: 'none', currency: null, earnings: 0, hourlyRate: null }
}
