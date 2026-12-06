<script setup lang="ts">
import { useId } from 'vue'
import Field from './Field.vue'

const props = withDefaults(
  defineProps<{
    label: string
    min?: number
    max?: number
    step?: number
    hint?: string
    error?: string
    hideLabel?: boolean
  }>(),
  {
    min: 0,
    max: 100,
    step: 1,
    hint: '',
    error: '',
    hideLabel: false,
  },
)

const model = defineModel<number>({ required: true })
const id = useId()
</script>

<template>
  <Field :label="label" :input-id="id" :hint="hint" :error="error" :hide-label="hideLabel">
    <input
      :id="id"
      v-model.number="model"
      type="range"
      :min="props.min"
      :max="props.max"
      :step="props.step"
      :aria-invalid="Boolean(error) || undefined"
      :aria-describedby="hint || error ? `${id}-help` : undefined"
      class="w-full accent-company-300"
    />
  </Field>
</template>
