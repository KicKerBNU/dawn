import { useI18n } from 'vue-i18n'

const validationKeys = {
  required: 'validation.required',
  invalidEmail: 'validation.invalidEmail',
  invalidDate: 'validation.invalidDate',
  invalidMonth: 'validation.invalidMonth',
  invalidHours: 'validation.invalidHours',
  invalidAmount: 'validation.invalidAmount',
  invalidTime: 'validation.invalidTime',
  invalidTimeZone: 'validation.invalidTimeZone',
  invalidCurrency: 'validation.invalidCurrency',
  tooLong: 'validation.tooLong',
} as const

export function useValidationMessage() {
  const { t } = useI18n()
  return (code: string | undefined) => {
    if (!code || !(code in validationKeys)) return ''
    return t(validationKeys[code as keyof typeof validationKeys])
  }
}
