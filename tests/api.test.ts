import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { createDawnApp } from '../server/app'
import type { Mailer } from '../server/mailer'
import { createRepository } from '../server/repository'
import { runReminderTick } from '../server/scheduler'
import type { DawnData } from '@/shared/types/data'

let directory = ''

afterEach(async () => {
  if (directory) await rm(directory, { recursive: true, force: true })
  directory = ''
})

function mailer(): Mailer & { sent: number } {
  return {
    sent: 0,
    isConfigured: () => true,
    async send() {
      this.sent += 1
    },
  }
}

async function setup() {
  directory = await mkdtemp(path.join(tmpdir(), 'dawn-'))
  const repository = createRepository(path.join(directory, 'dawn.json'))
  const sender = mailer()
  const app = createDawnApp(repository, sender)
  return { repository, sender, app }
}

describe('dawn api', () => {
  it('stores one work day, rejects bad hours, and deletes the day', async () => {
    const { app } = await setup()
    const created = await app.request('/api/work-logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        date: '2026-11-27',
        hours: 1.5,
        painPoints: 'Bundle size',
        learned: 'Map colors to tokens',
        notes: '',
      }),
    })
    expect(created.status).toBe(200)
    const saved = (await created.json()) as { id: string; hours: number }
    expect(saved.hours).toBe(1.5)

    const invalid = await app.request('/api/work-logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date: '2026-11-28', hours: 30, painPoints: '', learned: '', notes: '' }),
    })
    expect(invalid.status).toBe(422)

    const listed = await app.request('/api/data')
    const data = (await listed.json()) as DawnData
    expect(data.workLogs).toHaveLength(1)

    const removed = await app.request(`/api/work-logs/${saved.id}`, { method: 'DELETE' })
    expect(removed.status).toBe(204)
    const after = (await (await app.request('/api/data')).json()) as DawnData
    expect(after.workLogs).toHaveLength(0)
  })

  it('sends the daily email once and keeps that mark when settings change', async () => {
    const { app, repository, sender } = await setup()
    const saved = await app.request('/api/notifications', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        enabled: true,
        email: 'ada@example.com',
        sendAt: '09:00',
        timezone: 'UTC',
        locale: 'en-US',
      }),
    })
    expect(saved.status).toBe(200)

    const sent = await runReminderTick(repository, sender, new Date('2026-11-27T09:01:00.000Z'))
    expect(sent).toBe(true)
    expect(sender.sent).toBe(1)

    const again = await runReminderTick(repository, sender, new Date('2026-11-27T09:01:30.000Z'))
    expect(again).toBe(false)
    expect(sender.sent).toBe(1)

    const updated = await app.request('/api/notifications', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        enabled: true,
        email: 'grace@example.com',
        sendAt: '09:00',
        timezone: 'UTC',
        locale: 'pt-BR',
      }),
    })
    const body = (await updated.json()) as DawnData['notifications']
    expect(body.email).toBe('grace@example.com')
    expect(body.lastSentOn).toBe('2026-11-27')
  })
})
