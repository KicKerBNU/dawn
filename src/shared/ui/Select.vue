<script setup lang="ts">
import { useId } from 'vue'
import Field from './Field.vue'

withDefaults(
  defineProps<{
    label: string
    options: { value: string; label: string }[]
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
</script>

<template>
  <Field :label="label" :input-id="id" :hint="hint" :error="error">
    <select
      :id="id"
      v-model="model"
      :aria-invalid="Boolean(error) || undefined"
      :aria-describedby="hint || error ? `${id}-help` : undefined"
      class="rounded-150 border bg-grey-25 px-150 py-100 text-14 font-display text-grey-500 outline-none transition focus:border-company-300"
      :class="error ? 'border-error-300' : 'border-grey-50'"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
    </select>
  </Field>
</template>
