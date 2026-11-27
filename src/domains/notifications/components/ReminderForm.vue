<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import type { AppLocale } from '@/shared/i18n'
import { useValidationMessage } from '@/shared/i18n/validation-message'
import Button from '@/shared/ui/Button.vue'
import Checkbox from '@/shared/ui/Checkbox.vue'
import Select from '@/shared/ui/Select.vue'
import TextField from '@/shared/ui/TextField.vue'
import { validateNotification } from '../services/schedule'
import { listTimeZones } from '../services/time-zones'
import type { NotificationDraft, NotificationSettings } from '../types'

const props = defineProps<{
  settings: NotificationSettings
  saving: boolean
}>()

const emit = defineEmits<{ submit: [draft: NotificationDraft] }>()
const { t, locale } = useI18n()
const message = useValidationMessage()

const enabled = ref(false)
const email = ref('')
const sendAt = ref('09:00')
const timezone = ref('UTC')
const errors = ref<Record<string, string>>({})

watch(
  () => props.settings,
  (settings) => {
    enabled.value = settings.enabled
    email.value = settings.email
    sendAt.value = settings.sendAt
    timezone.value = settings.timezone
    errors.value = {}
  },
  { immediate: true },
)

const zoneOptions = computed(() => {
  const zones = listTimeZones()
  const values = zones.includes(timezone.value) ? zones : [timezone.value, ...zones]
  return values.map((zone) => ({ value: zone, label: zone }))
})

function onSubmit() {
  const parsed = validateNotification({
    enabled: enabled.value,
    email: email.value,
    sendAt: sendAt.value,
    timezone: timezone.value,
    locale: locale.value as AppLocale,
  })
  if (!parsed.ok) {
    errors.value = parsed.errors
    return
  }
  errors.value = {}
  emit('submit', parsed.value)
}
</script>

<template>
  <form class="grid gap-4" novalidate @submit.prevent="onSubmit">
    <Checkbox v-model="enabled" :label="t('reminders.enabled')" />
    <TextField
      v-model="email"
      name="email"
      type="email"
      autocomplete="email"
      :label="t('reminders.email')"
      :error="message(errors.email)"
    />
    <div class="grid gap-4 sm:grid-cols-2">
      <TextField v-model="sendAt" name="sendAt" type="time" step="60" :label="t('reminders.time')" :error="message(errors.sendAt)" />
      <Select
        v-model="timezone"
        :label="t('reminders.timezone')"
        :hint="t('reminders.timezoneHint')"
        :options="zoneOptions"
        :error="message(errors.timezone)"
      />
    </div>
    <div>
      <Button type="submit" :disabled="saving">{{ saving ? t('common.saving') : t('reminders.save') }}</Button>
    </div>
  </form>
</template>
