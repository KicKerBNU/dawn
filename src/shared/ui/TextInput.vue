<script setup lang="ts">
import { useAttrs, useId } from 'vue'
import Field from './Field.vue'

defineOptions({ inheritAttrs: false })

withDefaults(
  defineProps<{
    label: string
    type?: string
    hint?: string
    error?: string
    min?: string
    max?: string
    step?: string
  }>(),
  {
    type: 'text',
    hint: '',
    error: '',
  },
)

const model = defineModel<string>({ required: true })
const attrs = useAttrs()
const id = useId()

function onInput(event: Event) {
  if (event.target instanceof HTMLInputElement) model.value = event.target.value
}
</script>

<template>
  <Field :label="label" :input-id="id" :hint="hint" :error="error">
    <input
      v-bind="attrs"
      :id="id"
      :value="model"
      :type="type"
      :min="min"
      :max="max"
      :step="step"
      :aria-invalid="Boolean(error) || undefined"
      :aria-describedby="hint || error ? `${id}-help` : undefined"
      class="rounded-150 border bg-grey-25 px-150 py-100 text-14 font-display text-grey-500 outline-none transition focus:border-company-300"
      :class="error ? 'border-error-300' : 'border-grey-50'"
      @input="onInput"
    />
  </Field>
</template>
