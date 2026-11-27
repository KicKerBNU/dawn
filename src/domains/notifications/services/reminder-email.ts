import type { AppLocale } from '@/shared/i18n/types'
import { formatLongDate } from '@/shared/lib/dates'
import { formatHours } from '@/shared/lib/number'

const copy = {
  'en-US': {
    subject: 'Time to start your Dawn routine',
    heading: "It's time to start today's Dawn routine.",
    logged: 'Yesterday ({date}) you logged {hours} h.',
    missing: 'Yesterday ({date}) has no entry yet.',
    action: 'Open Dawn and write down the hours, the pain points, and what you need to remember.',
    link: 'Open Dawn',
  },
  'pt-BR': {
    subject: 'Hora de começar a rotina Dawn',
    heading: 'Está na hora de começar a rotina de hoje no Dawn.',
    logged: 'Ontem ({date}) você registrou {hours} h.',
    missing: 'Ontem ({date}) ainda não tem registro.',
    action: 'Abra o Dawn e anote as horas, os pontos de dor e o que você precisa lembrar.',
    link: 'Abrir o Dawn',
  },
} satisfies Record<AppLocale, Record<string, string>>

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '')
}

export function safeAppUrl(value: string): string {
  try {
    const url = new URL(value)
    if (url.protocol === 'http:' || url.protocol === 'https:') return url.toString()
  } catch {
    // Ignore malformed app URLs and use the local default.
  }
  return 'http://localhost:5173'
}

export function buildReminderEmail(input: {
  locale: AppLocale
  appUrl: string
  yesterday: string
  yesterdayHours: number | null
  test: boolean
}): { subject: string; html: string; text: string } {
  const text = copy[input.locale]
  const appUrl = safeAppUrl(input.appUrl)
  const yesterdayLabel = formatLongDate(input.yesterday, input.locale)
  const hours = input.yesterdayHours == null ? '' : formatHours(input.yesterdayHours, input.locale)
  const yesterdayLine =
    input.yesterdayHours == null
      ? fill(text.missing, { date: yesterdayLabel })
      : fill(text.logged, { date: yesterdayLabel, hours })
  const subject = input.test ? `[Test] ${text.subject}` : text.subject
  const plain = [text.heading, yesterdayLine, text.action, appUrl].join('\n\n')
  const html = `<!doctype html>
<html lang="${input.locale}">
  <body style="margin:0;background:#f3eee4;color:#1c1915;font-family:Georgia,sans-serif;">
    <div style="max-width:32rem;margin:0 auto;padding:32px 20px;">
      <p style="margin:0;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#9a4316;">Dawn</p>
      <h1 style="font-size:32px;line-height:1.2;margin:12px 0;">${escapeHtml(text.heading)}</h1>
      <p style="font-size:16px;line-height:1.5;">${escapeHtml(yesterdayLine)}</p>
      <p style="font-size:16px;line-height:1.5;">${escapeHtml(text.action)}</p>
      <a href="${escapeHtml(appUrl)}" style="display:inline-block;margin-top:8px;background:#e07a3d;color:#1c1915;text-decoration:none;padding:12px 18px;border-radius:999px;">${escapeHtml(text.link)}</a>
    </div>
  </body>
</html>`
  return { subject, html, text: plain }
}
