<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatLongDate } from '@/shared/lib/dates'
import { ApiError } from '@/shared/lib/api'
import Button from '@/shared/ui/Button.vue'
import Card from '@/shared/ui/Card.vue'
import PageHeader from '@/shared/ui/PageHeader.vue'
import ReminderForm from '../components/ReminderForm.vue'
import { useNotificationStore } from '../stores/notification.store'
import type { NotificationDraft } from '../types'

const { t, locale } = useI18n()
const notifications = useNotificationStore()
const saving = ref(false)
const sending = ref(false)
const notice = ref<'saved' | 'sent' | 'failed' | ''>('')
const healthError = ref(false)

onMounted(async () => {
  try {
    await notifications.loadHealth()
  } catch {
    healthError.value = true
  }
})

async function onSubmit(draft: NotificationDraft) {
  saving.value = true
  notice.value = ''
  try {
    await notifications.save(draft)
    notice.value = 'saved'
  } catch {
    notice.value = 'failed'
  } finally {
    saving.value = false
  }
}

async function sendTest() {
  sending.value = true
  notice.value = ''
  try {
    await notifications.sendTest()
    notice.value = 'sent'
  } catch (cause) {
    notice.value = 'failed'
    if (cause instanceof ApiError && cause.status === 503) healthError.value = false
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section class="grid gap-6">
    <PageHeader :title="t('reminders.title')" :description="t('reminders.description')" />
    <Card>
      <ReminderForm :settings="notifications.settings" :saving="saving" @submit="onSubmit" />
      <p v-if="notice === 'saved'" class="mt-3 text-sm text-moss">{{ t('reminders.saved') }}</p>
      <p v-else-if="notice === 'sent'" class="mt-3 text-sm text-moss">{{ t('reminders.testSent') }}</p>
      <p v-else-if="notice === 'failed'" class="mt-3 text-sm text-clay">{{ t('reminders.sendFailed') }}</p>
    </Card>
    <Card>
      <p class="text-sm text-ink-soft">{{ t('reminders.lastSent') }}</p>
      <p class="mt-1 font-display text-2xl text-ink">
        {{
          notifications.settings.lastSentOn
            ? formatLongDate(notifications.settings.lastSentOn, locale)
            : t('reminders.never')
        }}
      </p>
      <p class="mt-4 text-sm text-ink-soft">{{ t('reminders.window') }}</p>
      <p class="mt-2 text-sm text-ink-soft">{{ t('reminders.resendHint') }}</p>
      <p v-if="healthError" class="mt-3 text-sm text-clay">{{ t('reminders.serverDown') }}</p>
      <p v-else-if="notifications.health && !notifications.health.mailConfigured" class="mt-3 text-sm text-clay">
        {{ t('reminders.mailMissing') }}
      </p>
      <div class="mt-4">
        <Button variant="secondary" :disabled="sending || !notifications.settings.email" @click="sendTest">
          {{ sending ? t('common.saving') : t('reminders.sendTest') }}
        </Button>
      </div>
    </Card>
  </section>
</template>
