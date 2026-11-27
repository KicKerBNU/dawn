export function listTimeZones(): string[] {
  if (typeof Intl.supportedValuesOf !== 'function') return ['UTC']
  return Intl.supportedValuesOf('timeZone')
}
