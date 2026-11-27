export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Record<string, string> }

export function readText(
  value: unknown,
  key: string,
  errors: Record<string, string>,
  max = 4000,
): string {
  if (typeof value !== 'string') {
    errors[key] = 'required'
    return ''
  }
  const trimmed = value.trim()
  if (trimmed.length > max) errors[key] = 'tooLong'
  return trimmed
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 200
}

export function normalizeTime(value: string): string | null {
  const match = /^(\d{2}):(\d{2})(?::\d{2})?$/.exec(value)
  if (!match) return null
  const hour = Number(match[1])
  const minute = Number(match[2])
  if (hour > 23 || minute > 59) return null
  return `${match[1]}:${match[2]}`
}
