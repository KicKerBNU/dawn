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
  <Field :label="label" :input-id="`${id}-0`" :hint="hint" :error="error">
    <div class="flex flex-wrap gap-150" role="radiogroup" :aria-label="label">
      <label v-for="(option, index) in options" :key="option.value" class="inline-flex cursor-pointer items-center gap-100 text-14 text-grey-500">
        <input
          :id="index === 0 ? `${id}-0` : undefined"
          v-model="model"
          type="radio"
          class="size-200 accent-company-300"
          :value="option.value"
          :name="id"
          :aria-describedby="hint || error ? `${id}-0-help` : undefined"
        />
        {{ option.label }}
      </label>
    </div>
  </Field>
</template>
