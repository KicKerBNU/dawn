export const currencies = ['USD', 'BRL'] as const

export type Currency = (typeof currencies)[number]

export interface EarningDraft {
  month: string
  amount: number
  currency: Currency
  source: string
}

export interface MonthlyEarning extends EarningDraft {
  id: string
  createdAt: string
}

export interface MonthComparison {
  month: string
  currency: Currency | null
  earnings: number
  hours: number
  hourlyRate: number | null
}
