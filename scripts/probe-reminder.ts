import { rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import type { Mailer } from '../server/mailer.ts'
import { createRepository } from '../server/repository.ts'
import { runReminderTick } from '../server/scheduler.ts'

const sendMs = 300
const saveBudgetMs = 50
const file = path.join(tmpdir(), `dawn-probe-${process.pid}.json`)

let sends = 0
let sendStarted = false

const mailer: Mailer = {
  isConfigured: () => true,
  async send() {
    sends += 1
    sendStarted = true
    await new Promise((resolve) => setTimeout(resolve, sendMs))
  },
}

const repository = createRepository(file)
const duringSend = new Date('2026-11-27T09:01:00.000Z')
const sameDay = new Date('2026-11-27T09:01:30.000Z')

try {
  await repository.saveNotifications({
    enabled: true,
    email: 'ada@example.com',
    sendAt: '09:00',
    timezone: 'UTC',
    locale: 'en-US',
  })

  const tick = runReminderTick(repository, mailer, duringSend)
  const waitStarted = Date.now()
  while (!sendStarted) {
    if (Date.now() - waitStarted > 1000) break
    await new Promise((resolve) => setTimeout(resolve, 5))
  }

  const saveStartedAt = performance.now()
  await repository.saveWorkLog({
    date: '2026-11-27',
    hours: 1,
    painPoints: '',
    learned: '',
    notes: '',
  })
  const saveMs = performance.now() - saveStartedAt
  await tick
  await runReminderTick(repository, mailer, sameDay)

  const savePass = saveMs < saveBudgetMs
  const oneEmail = sends === 1
  console.log(`email send ${sendMs} ms`)
  console.log(`work-log save ${saveMs.toFixed(1)} ms`)
  console.log(`emails sent ${sends}`)
  console.log(savePass ? 'PASS save under 50 ms' : 'FAIL save under 50 ms')
  console.log(oneEmail ? 'PASS one email that day' : 'FAIL one email that day')
  if (!savePass || !oneEmail) process.exitCode = 1
} finally {
  await rm(file, { force: true })
}
