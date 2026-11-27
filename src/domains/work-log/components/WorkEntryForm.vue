<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useValidationMessage } from '@/shared/i18n/validation-message'
import { validateWorkLog } from '../services/work-log'
import type { WorkLog, WorkLogDraft } from '../types'
import Button from '@/shared/ui/Button.vue'
import Textarea from '@/shared/ui/Textarea.vue'
import TextField from '@/shared/ui/TextField.vue'

const props = defineProps<{
  date: string
  entry: WorkLog | null
  saving: boolean
}>()

const emit = defineEmits<{
  submit: [draft: WorkLogDraft]
  'update:date': [date: string]
}>()

const { t } = useI18n()
const message = useValidationMessage()
const date = ref(props.date)
const hours = ref('')
const painPoints = ref('')
const learned = ref('')
const notes = ref('')
const errors = ref<Record<string, string>>({})

watch(
  () => props.date,
  (value) => {
    date.value = value
  },
)

watch(date, (value) => {
  if (value !== props.date) emit('update:date', value)
})

watch(
  () => `${props.date}:${props.entry?.id ?? ''}`,
  () => {
    hours.value = props.entry ? String(props.entry.hours) : ''
    painPoints.value = props.entry?.painPoints ?? ''
    learned.value = props.entry?.learned ?? ''
    notes.value = props.entry?.notes ?? ''
    errors.value = {}
  },
  { immediate: true },
)

function onSubmit() {
  const hoursText = String(hours.value ?? '').trim().replace(',', '.')
  const parsed = validateWorkLog({
    date: date.value,
    hours: hoursText === '' ? Number.NaN : Number(hoursText),
    painPoints: painPoints.value,
    learned: learned.value,
    notes: notes.value,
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
    <div class="grid gap-4 sm:grid-cols-2">
      <TextField v-model="date" name="date" type="date" :label="t('today.date')" :error="message(errors.date)" />
      <TextField
        v-model="hours"
        name="hours"
        type="number"
        min="0"
        max="24"
        step="0.25"
        :label="t('today.hours')"
        :hint="t('today.hoursHint')"
        :error="message(errors.hours)"
      />
    </div>
    <Textarea v-model="painPoints" :label="t('today.painPoints')" :hint="t('today.painHint')" :error="message(errors.painPoints)" />
    <Textarea v-model="learned" :label="t('today.learned')" :hint="t('today.learnedHint')" :error="message(errors.learned)" />
    <Textarea v-model="notes" :rows="3" :label="t('today.notes')" :hint="t('today.notesHint')" :error="message(errors.notes)" />
    <div>
      <Button type="submit" :disabled="saving">{{ saving ? t('common.saving') : t('common.save') }}</Button>
    </div>
  </form>
</template>
