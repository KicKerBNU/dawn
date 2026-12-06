import { todayISO } from '@/shared/lib/dates'

export interface CalendarCell {
  iso: string
  label: string
  outside: boolean
}

export function monthValue(iso: string): string {
  return iso.slice(0, 7)
}

export function parseMonth(value: string): { year: number; month: number } {
  const match = /^(\d{4})-(\d{2})/.exec(value)
  if (!match) {
    const today = todayISO()
    return { year: Number(today.slice(0, 4)), month: Number(today.slice(5, 7)) }
  }
  return { year: Number(match[1]), month: Number(match[2]) }
}

export function shiftMonth(value: string, delta: number): string {
  const { year, month } = parseMonth(value)
  const date = new Date(year, month - 1 + delta, 1)
  const nextMonth = String(date.getMonth() + 1).padStart(2, '0')
  return `${date.getFullYear()}-${nextMonth}`
}

export function monthCells(value: string): CalendarCell[] {
  const { year, month } = parseMonth(value)
  const cursor = new Date(year, month - 1, 1)
  cursor.setDate(cursor.getDate() - cursor.getDay())
  return Array.from({ length: 42 }, () => {
    const iso = todayISO(cursor)
    const cell = {
      iso,
      label: String(cursor.getDate()),
      outside: cursor.getMonth() !== month - 1,
    }
    cursor.setDate(cursor.getDate() + 1)
    return cell
  })
}

export function weekdayLabels(locale: string): string[] {
  const sunday = new Date(2026, 5, 7)
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(sunday)
    date.setDate(sunday.getDate() + index)
    return new Intl.DateTimeFormat(locale, { weekday: 'narrow' }).format(date)
  })
}

export function monthNames(locale: string): string[] {
  return Array.from({ length: 12 }, (_, index) =>
    new Intl.DateTimeFormat(locale, { month: 'short' }).format(new Date(2026, index, 1)),
  )
}

export function formatDateLabel(value: string, locale: string, mode: 'date' | 'month'): string {
  const { year, month } = parseMonth(value)
  if (mode === 'month') {
    return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(new Date(year, month - 1, 1))
  }
  const day = Number(value.slice(8, 10)) || 1
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(year, month - 1, day),
  )
}
