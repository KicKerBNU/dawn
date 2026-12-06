import { Resend } from 'resend'
import { shiftIsoDate } from '../src/shared/lib/dates.ts'
import { buildReminderEmail, safeAppUrl } from '../src/domains/notifications/services/reminder-email.ts'
import { zonedNow } from '../src/domains/notifications/services/schedule.ts'
import type { DawnData } from '../src/shared/types/data.ts'

export class MailError extends Error {
  constructor(readonly code: 'mailNotConfigured' | 'mailFailed') {
    super(code)
    this.name = 'MailError'
  }
}

export interface Mailer {
  isConfigured(): boolean
  send(data: DawnData, test: boolean): Promise<void>
}

export function createResendMailer(): Mailer {
  return {
    isConfigured: () => Boolean(process.env.RESEND_API_KEY),
    async send(data, test) {
      await new Promise(resolve => setTimeout(resolve, 300));
      const apiKey = process.env.RESEND_API_KEY
      if (!apiKey) throw new MailError('mailNotConfigured')
      const settings = data.notifications
      const now = zonedNow(settings.timezone)
      const yesterday = shiftIsoDate(now.date, -1)
      const previous = data.workLogs.find((entry) => entry.date === yesterday)
      const message = buildReminderEmail({
        locale: settings.locale,
        appUrl: safeAppUrl(process.env.APP_URL || 'http://localhost:5173'),
        yesterday,
        yesterdayHours: previous ? previous.hours : null,
        test,
      })
      const resend = new Resend(apiKey)
      const { error } = await resend.emails.send({
        from: process.env.RESEND_FROM || 'Dawn <onboarding@resend.dev>',
        to: settings.email,
        subject: message.subject,
        html: message.html,
        text: message.text,
      })
      if (error) throw new MailError('mailFailed')
    },
  }
}
