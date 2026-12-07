import { shouldSendDailyEmail, zonedNow } from '../src/domains/notifications/services/schedule.ts'
import type { DawnData } from '../src/shared/types/data.ts'
import type { Mailer } from './mailer.ts'
import type { DawnRepository } from './repository.ts'

export async function runReminderTick(repository: DawnRepository, mailer: Mailer, now = new Date()): Promise<boolean> {
  const before = await repository.read()
  let toSend: DawnData | null = null
  await repository.withData(async (data) => {
    const zoned = zonedNow(data.notifications.timezone, now)
    if (!shouldSendDailyEmail(data.notifications, zoned)) return data
    toSend = data
    return {
      ...data,
      notifications: { ...data.notifications, lastSentOn: zoned.date },
    }
  })
  const after = await repository.read()
  if (toSend) await mailer.send(toSend, false)
  return after.notifications.lastSentOn !== before.notifications.lastSentOn
}
