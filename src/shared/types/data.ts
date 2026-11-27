import type { MonthlyEarning } from '@/domains/earnings/types'
import type { NotificationSettings } from '@/domains/notifications/types'
import type { WorkLog } from '@/domains/work-log/types'

export interface DawnData {
  workLogs: WorkLog[]
  earnings: MonthlyEarning[]
  notifications: NotificationSettings
}
