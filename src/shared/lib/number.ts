export function round2(value: number): number {
  return Math.round(value * 100) / 100
}

export function formatHours(hours: number, locale: string): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(hours)
}
