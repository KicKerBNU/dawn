import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { Hono } from 'hono'
import { validateEarning } from '../src/domains/earnings/services/comparison.ts'
import { validateNotification } from '../src/domains/notifications/services/schedule.ts'
import { validateWorkLog } from '../src/domains/work-log/services/work-log.ts'
import { MailError, type Mailer } from './mailer.ts'
import type { DawnRepository } from './repository.ts'

const contentTypes: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
}

function contentType(filePath: string): string {
  return contentTypes[path.extname(filePath)] ?? 'application/octet-stream'
}

async function serveClient(requestPath: string): Promise<Response> {
  const root = path.resolve('dist')
  const relative = requestPath === '/' ? 'index.html' : decodeURIComponent(requestPath).replace(/^\/+/, '')
  const filePath = path.resolve(root, relative)
  const insideRoot = filePath === root || filePath.startsWith(`${root}${path.sep}`)
  if (!insideRoot) return Response.json({ error: 'notFound' }, { status: 404 })

  try {
    const body = new Uint8Array(await readFile(filePath))
    return new Response(body, { headers: { 'Content-Type': contentType(filePath) } })
  } catch {
    if (path.extname(relative)) return Response.json({ error: 'notFound' }, { status: 404 })
    try {
      const html = new Uint8Array(await readFile(path.join(root, 'index.html')))
      return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
    } catch {
      return Response.json({ error: 'notFound' }, { status: 404 })
    }
  }
}

export function createDawnApp(repository: DawnRepository, mailer: Mailer, options?: { serveClient?: boolean }) {
  const app = new Hono()

  app.onError((error, c) => {
    console.error(error)
    return c.json({ error: 'server' }, 500)
  })

  app.get('/api/health', (c) => c.json({ ok: true as const, mailConfigured: mailer.isConfigured() }))

  app.get('/api/data', async (c) => c.json(await repository.read()))

  app.post('/api/work-logs', async (c) => {
    const parsed = validateWorkLog(await c.req.json().catch(() => null))
    if (!parsed.ok) return c.json({ errors: parsed.errors }, 422)
    return c.json(await repository.saveWorkLog(parsed.value))
  })

  app.delete('/api/work-logs/:id', async (c) => {
    await repository.deleteWorkLog(c.req.param('id'))
    return c.body(null, 204)
  })

  app.post('/api/earnings', async (c) => {
    const parsed = validateEarning(await c.req.json().catch(() => null))
    if (!parsed.ok) return c.json({ errors: parsed.errors }, 422)
    return c.json(await repository.saveEarning(parsed.value))
  })

  app.delete('/api/earnings/:id', async (c) => {
    await repository.deleteEarning(c.req.param('id'))
    return c.body(null, 204)
  })

  app.put('/api/notifications', async (c) => {
    const parsed = validateNotification(await c.req.json().catch(() => null))
    if (!parsed.ok) return c.json({ errors: parsed.errors }, 422)
    return c.json(await repository.saveNotifications(parsed.value))
  })

  app.post('/api/notifications/send', async (c) => {
    const data = await repository.read()
    if (!data.notifications.email) return c.json({ errors: { email: 'invalidEmail' } }, 422)
    try {
      await mailer.send(data, true)
      return c.json({ ok: true })
    } catch (error) {
      if (error instanceof MailError && error.code === 'mailNotConfigured') {
        return c.json({ error: 'mailNotConfigured' }, 503)
      }
      console.error(error)
      return c.json({ error: 'mailFailed' }, 502)
    }
  })

  app.notFound(async (c) => {
    if (!options?.serveClient || c.req.path.startsWith('/api')) return c.json({ error: 'notFound' }, 404)
    return serveClient(c.req.path)
  })

  return app
}
