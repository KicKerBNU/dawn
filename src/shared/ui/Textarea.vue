<script setup lang="ts">
import { useId } from 'vue'
import Field from './Field.vue'

withDefaults(
  defineProps<{
    label: string
    hint?: string
    error?: string
    rows?: number
  }>(),
  {
    hint: '',
    error: '',
    rows: 4,
  },
)

const model = defineModel<string>({ required: true })
const id = useId()
</script>

<template>
  <Field :label="label" :input-id="id" :hint="hint" :error="error">
    <textarea
      :id="id"
      v-model="model"
      :rows="rows"
      :aria-invalid="Boolean(error) || undefined"
      :aria-describedby="hint || error ? `${id}-help` : undefined"
      class="resize-y rounded-150 border bg-grey-25 px-150 py-100 text-14 font-display text-grey-500 outline-none transition focus:border-company-300"
      :class="error ? 'border-error-300' : 'border-grey-50'"
    />
  </Field>
</template>
