import { createI18n } from 'vue-i18n'
import enUS from './locales/en-US'
import ptBR from './locales/pt-BR'
import { isAppLocale, type AppLocale } from './types'

const storageKey = 'dawn.locale'

function readStoredLocale(): AppLocale {
  if (typeof localStorage === 'undefined') return 'en-US'
  const stored = localStorage.getItem(storageKey)
  return stored && isAppLocale(stored) ? stored : 'en-US'
}

export const i18n = createI18n({
  legacy: false,
  globalInjection: false,
  locale: readStoredLocale(),
  fallbackLocale: 'en-US',
  messages: {
    'en-US': enUS,
    'pt-BR': ptBR,
  },
})

export function setLocale(locale: AppLocale) {
  i18n.global.locale.value = locale
  localStorage.setItem(storageKey, locale)
  if (typeof document !== 'undefined') document.documentElement.lang = locale
}

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.global.locale.value
}

export { appLocales, isAppLocale, type AppLocale } from './types'
