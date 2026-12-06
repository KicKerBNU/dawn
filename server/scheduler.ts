import { shouldSendDailyEmail, zonedNow } from '../src/domains/notifications/services/schedule.ts'
import type { Mailer } from './mailer.ts'
import type { DawnRepository } from './repository.ts'
import type { DawnData } from '../src/shared/types/data.ts'

export async function runReminderTick(repository: DawnRepository, mailer: Mailer, now = new Date()): Promise<boolean> {
  const before = await repository.read()
  let toSend: DawnData | null = null
  await repository.withData(async (data) => {
    const zoned = zonedNow(data.notifications.timezone, now)
    if (!shouldSendDailyEmail(data.notifications, zoned)) return data
    await mailer.send(data, false)
    return {
      ...data,
      notifications: { ...data.notifications, lastSentOn: zoned.date },
    }
  })
  if(toSend) await mailer.send(toSend, false);
  const after = await repository.read()
  return after.notifications.lastSentOn !== before.notifications.lastSentOn
}
