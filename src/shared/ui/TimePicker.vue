<script setup lang="ts">
import { computed, useId } from 'vue'
import Field from './Field.vue'

const props = withDefaults(
  defineProps<{
    label: string
    hint?: string
    error?: string
  }>(),
  {
    hint: '',
    error: '',
  },
)

const model = defineModel<string>({ required: true })
const id = useId()

const hour = computed(() => model.value.slice(0, 2) || '00')
const minute = computed(() => model.value.slice(3, 5) || '00')
const hours = Array.from({ length: 24 }, (_, index) => String(index).padStart(2, '0'))
const minutes = computed(() => {
  const options = Array.from({ length: 12 }, (_, index) => String(index * 5).padStart(2, '0'))
  if (!options.includes(minute.value)) options.push(minute.value)
  return options.sort()
})

function setHour(event: Event) {
  if (event.target instanceof HTMLSelectElement) model.value = `${event.target.value}:${minute.value}`
}

function setMinute(event: Event) {
  if (event.target instanceof HTMLSelectElement) model.value = `${hour.value}:${event.target.value}`
}

const selectClass =
  'rounded-150 border bg-grey-25 px-150 py-100 text-14 font-display text-grey-500 outline-none transition focus:border-company-300'
</script>

<template>
  <Field :label="label" :input-id="id" :hint="hint" :error="error">
    <div class="grid grid-cols-2 gap-100">
      <select
        :id="id"
        :value="hour"
        :aria-invalid="Boolean(error) || undefined"
        :aria-describedby="hint || error ? `${id}-help` : undefined"
        :class="[selectClass, props.error ? 'border-error-300' : 'border-grey-50']"
        @change="setHour"
      >
        <option v-for="item in hours" :key="item" :value="item">{{ item }}</option>
      </select>
      <select
        :value="minute"
        :aria-label="label"
        :class="[selectClass, props.error ? 'border-error-300' : 'border-grey-50']"
        @change="setMinute"
      >
        <option v-for="item in minutes" :key="item" :value="item">{{ item }}</option>
      </select>
    </div>
  </Field>
</template>
