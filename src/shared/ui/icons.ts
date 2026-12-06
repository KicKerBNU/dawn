export const iconNames = [
  'check',
  'close',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'info',
  'success',
  'warning',
  'error',
  'star',
  'upload',
  'calendar',
  'clock',
] as const

export type IconName = (typeof iconNames)[number]

export const iconPaths: Record<IconName, string> = {
  check: 'M5 12.5 9.5 17 19 7.5',
  close: 'M7 7 17 17 M17 7 7 17',
  'chevron-down': 'M6 9 12 15 18 9',
  'chevron-left': 'M14 6 8 12 14 18',
  'chevron-right': 'M10 6 16 12 10 18',
  info: 'M12 12 m-8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0 M12 11 v5 M12 8 h0.01',
  success: 'M12 12 m-8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0 M8.5 12.5 11 15 15.5 9.5',
  warning: 'M12 4 20.5 19 H3.5 Z M12 10 v4 M12 16.5 h0.01',
  error: 'M12 12 m-8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0 M9 9 15 15 M15 9 9 15',
  star: 'M12 3.6 14.5 9.1 20.5 9.7 15.9 13.8 17.2 19.7 12 16.6 6.8 19.7 8.1 13.8 3.5 9.7 9.5 9.1 Z',
  upload: 'M12 16 V6 M8 10 12 6 16 10 M5 19 h14',
  calendar: 'M5 6 h14 v13 H5 Z M5 10 h14 M8 4 v4 M16 4 v4',
  clock: 'M12 12 m-8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0 M12 8 v5 l3 2',
}
