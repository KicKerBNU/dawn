export const appLocales = ['en-US', 'pt-BR'] as const

export type AppLocale = (typeof appLocales)[number]

export function isAppLocale(value: string): value is AppLocale {
  return value === 'en-US' || value === 'pt-BR'
}
