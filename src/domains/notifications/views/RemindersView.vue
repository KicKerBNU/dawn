<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatLongDate } from '@/shared/lib/dates'
import { ApiError } from '@/shared/lib/api'
import Alert from '@/shared/ui/Alert.vue'
import Button from '@/shared/ui/Button.vue'
import Card from '@/shared/ui/Card.vue'
import PageHeader from '@/shared/ui/PageHeader.vue'
import SidePanel from '@/shared/ui/SidePanel.vue'
import { useToast } from '@/shared/ui/toast'
import ReminderForm from '../components/ReminderForm.vue'
import { useNotificationStore } from '../stores/notification.store'
import type { NotificationDraft } from '../types'

const { t, locale } = useI18n()
const toast = useToast()
const notifications = useNotificationStore()
const saving = ref(false)
const sending = ref(false)
const failed = ref(false)
const healthError = ref(false)
const detailsOpen = ref(false)

onMounted(async () => {
  try {
    await notifications.loadHealth()
  } catch {
    healthError.value = true
  }
})

async function onSubmit(draft: NotificationDraft) {
  saving.value = true
  failed.value = false
  try {
    await notifications.save(draft)
    toast.push(t('reminders.saved'), 'success')
  } catch {
    failed.value = true
  } finally {
    saving.value = false
  }
}

async function sendTest() {
  sending.value = true
  failed.value = false
  try {
    await notifications.sendTest()
    toast.push(t('reminders.testSent'), 'success')
  } catch (cause) {
    failed.value = true
    if (cause instanceof ApiError && cause.status === 503) healthError.value = false
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section class="grid gap-300">
    <PageHeader
      :title="t('reminders.title')"
      :description="t('reminders.description')"
      :breadcrumb-label="t('common.breadcrumb')"
      :crumbs="[
        { label: t('app.name'), to: { name: 'today' } },
        { label: t('reminders.title') },
      ]"
    />
    <Card>
      <ReminderForm :settings="notifications.settings" :saving="saving" @submit="onSubmit" />
      <Alert v-if="failed" class="mt-150" tone="error">{{ t('reminders.sendFailed') }}</Alert>
    </Card>
    <Card>
      <p class="text-14 text-grey-200">{{ t('reminders.lastSent') }}</p>
      <p class="mt-50 font-display text-24 text-grey-500">
        {{
          notifications.settings.lastSentOn
            ? formatLongDate(notifications.settings.lastSentOn, locale)
            : t('reminders.never')
        }}
      </p>
      <Alert v-if="healthError" class="mt-150" tone="error">{{ t('reminders.serverDown') }}</Alert>
      <Alert v-else-if="notifications.health && !notifications.health.mailConfigured" class="mt-150" tone="warning">
        {{ t('reminders.mailMissing') }}
      </Alert>
      <div class="mt-200 flex flex-wrap gap-100">
        <Button variant="secondary" :loading="sending" :disabled="!notifications.settings.email" @click="sendTest">
          {{ sending ? t('common.saving') : t('reminders.sendTest') }}
        </Button>
        <Button variant="ghost" @click="detailsOpen = true">{{ t('reminders.howItWorks') }}</Button>
      </div>
    </Card>
    <SidePanel :open="detailsOpen" :title="t('reminders.howItWorks')" :close-label="t('common.close')" @close="detailsOpen = false">
      <p>{{ t('reminders.window') }}</p>
      <p>{{ t('reminders.resendHint') }}</p>
    </SidePanel>
  </section>
</template>
