<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useValidationMessage } from '@/shared/i18n/validation-message'
import Button from '@/shared/ui/Button.vue'
import DatePicker from '@/shared/ui/DatePicker.vue'
import FileUpload from '@/shared/ui/FileUpload.vue'
import Slider from '@/shared/ui/Slider.vue'
import Textarea from '@/shared/ui/Textarea.vue'
import TextInput from '@/shared/ui/TextInput.vue'
import { validateWorkLog } from '../services/work-log'
import type { WorkLog, WorkLogDraft } from '../types'

const props = defineProps<{
  date: string
  entry: WorkLog | null
  saving: boolean
}>()

const emit = defineEmits<{
  submit: [draft: WorkLogDraft]
  'update:date': [date: string]
}>()

const { t, locale } = useI18n()
const message = useValidationMessage()
const date = ref(props.date)
const hours = ref('')
const painPoints = ref('')
const learned = ref('')
const notes = ref('')
const attachment = ref('')
const errors = ref<Record<string, string>>({})
const hoursNumber = computed({
  get() {
    const parsed = Number(String(hours.value).replace(',', '.'))
    return Number.isFinite(parsed) ? parsed : 0
  },
  set(value: number) {
    hours.value = String(value)
  },
})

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
    attachment.value = ''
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
  <form class="grid gap-200" novalidate @submit.prevent="onSubmit">
    <div class="grid gap-200 tablet:grid-cols-2">
      <DatePicker v-model="date" :locale="locale" :label="t('today.date')" :error="message(errors.date)" />
      <div class="grid gap-100">
        <TextInput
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
        <Slider v-model="hoursNumber" hide-label :min="0" :max="24" :step="0.25" :label="t('today.hours')" />
      </div>
    </div>
    <Textarea v-model="painPoints" :label="t('today.painPoints')" :hint="t('today.painHint')" :error="message(errors.painPoints)" />
    <Textarea v-model="learned" :label="t('today.learned')" :hint="t('today.learnedHint')" :error="message(errors.learned)" />
    <Textarea v-model="notes" :rows="3" :label="t('today.notes')" :hint="t('today.notesHint')" :error="message(errors.notes)" />
    <FileUpload
      v-model="attachment"
      :label="t('today.attachment')"
      :button-label="t('today.chooseFile')"
      :empty-label="t('today.noFile')"
      :hint="t('today.attachmentHint')"
    />
    <div>
      <Button type="submit" :loading="saving">{{ saving ? t('common.saving') : t('common.save') }}</Button>
    </div>
  </form>
</template>
