import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { insertEarning } from '../src/domains/earnings/services/comparison.ts'
import type { EarningDraft, MonthlyEarning } from '../src/domains/earnings/types.ts'
import { defaultNotifications } from '../src/domains/notifications/services/defaults.ts'
import type { NotificationDraft, NotificationSettings } from '../src/domains/notifications/types.ts'
import { upsertWorkLog } from '../src/domains/work-log/services/work-log.ts'
import type { WorkLog, WorkLogDraft } from '../src/domains/work-log/types.ts'
import type { DawnData } from '../src/shared/types/data.ts'

function defaultDataFile(): string {
  return process.env.DAWN_DATA_PATH ?? path.join(process.cwd(), 'data', 'dawn.json')
}

function emptyData(): DawnData {
  return { workLogs: [], earnings: [], notifications: defaultNotifications() }
}

function isDawnData(value: unknown): value is DawnData {
  if (!value || typeof value !== 'object') return false
  const data = value as DawnData
  return Array.isArray(data.workLogs) && Array.isArray(data.earnings) && Boolean(data.notifications)
}

function isMissingFile(error: unknown): boolean {
  return error instanceof Error && 'code' in error && error.code === 'ENOENT'
}

export function createRepository(file = defaultDataFile()) {
  let queue: Promise<void> = Promise.resolve()

  function synchronized<T>(task: () => Promise<T>): Promise<T> {
    const run = queue.then(task, task)
    queue = run.then(
      () => undefined,
      () => undefined,
    )
    return run
  }

  async function readFromDisk(): Promise<DawnData> {
    try {
      const parsed: unknown = JSON.parse(await readFile(file, 'utf8'))
      if (!isDawnData(parsed)) throw new Error('Dawn data file is invalid')
      return parsed
    } catch (error) {
      if (isMissingFile(error)) return emptyData()
      throw error
    }
  }

  async function writeToDisk(data: DawnData): Promise<void> {
    await mkdir(path.dirname(file), { recursive: true })
    const temporary = `${file}.tmp`
    await writeFile(temporary, `${JSON.stringify(data, null, 2)}\n`)
    await rename(temporary, file)
  }

  async function withData(update: (data: DawnData) => Promise<DawnData>): Promise<DawnData> {
    return synchronized(async () => {
      const current = await readFromDisk()
      const next = await update(current)
      if (next !== current) await writeToDisk(next)
      return next
    })
  }

  return {
    read: () => synchronized(readFromDisk),
    withData,
    async saveWorkLog(draft: WorkLogDraft): Promise<WorkLog> {
      const data = await withData(async (current) => ({
        ...current,
        workLogs: upsertWorkLog(current.workLogs, draft),
      }))
      const saved = data.workLogs.find((entry) => entry.date === draft.date)
      if (!saved) throw new Error('Work log was not stored')
      return saved
    },
    async deleteWorkLog(id: string): Promise<void> {
      await withData(async (current) => ({
        ...current,
        workLogs: current.workLogs.filter((entry) => entry.id !== id),
      }))
    },
    async saveEarning(draft: EarningDraft): Promise<MonthlyEarning> {
      const earning: MonthlyEarning = {
        ...draft,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }
      await withData(async (current) => ({
        ...current,
        earnings: insertEarning(current.earnings, earning),
      }))
      return earning
    },
    async deleteEarning(id: string): Promise<void> {
      await withData(async (current) => ({
        ...current,
        earnings: current.earnings.filter((entry) => entry.id !== id),
      }))
    },
    async saveNotifications(draft: NotificationDraft): Promise<NotificationSettings> {
      const data = await withData(async (current) => ({
        ...current,
        notifications: { ...draft, lastSentOn: current.notifications.lastSentOn },
      }))
      return data.notifications
    },
  }
}

export type DawnRepository = ReturnType<typeof createRepository>
