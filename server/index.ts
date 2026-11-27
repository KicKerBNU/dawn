import { existsSync } from 'node:fs'
import { loadEnvFile } from 'node:process'
import { serve } from '@hono/node-server'
import { createDawnApp } from './app.ts'
import { createResendMailer } from './mailer.ts'
import { createRepository } from './repository.ts'
import { runReminderTick } from './scheduler.ts'

if (existsSync('.env')) loadEnvFile('.env')

const port = Number(process.env.PORT) || 8787
const repository = createRepository()
const mailer = createResendMailer()
const app = createDawnApp(repository, mailer, { serveClient: process.env.NODE_ENV === 'production' })

async function tick() {
  try {
    const sent = await runReminderTick(repository, mailer)
    if (sent) console.log('Dawn daily reminder sent')
  } catch (error) {
    console.error('Dawn reminder failed', error)
  }
}

serve({ fetch: app.fetch, hostname: '127.0.0.1', port }, (info) => {
  console.log(`Dawn API http://127.0.0.1:${info.port}`)
  void tick()
  setInterval(() => {
    void tick()
  }, 30_000)
})
