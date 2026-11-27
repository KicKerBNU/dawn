<script setup lang="ts">
import { useAttrs, useId } from 'vue'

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
  <div class="grid gap-1.5">
    <label :for="id" class="text-sm font-medium text-ink">{{ label }}</label>
    <input
      v-bind="attrs"
      :id="id"
      :value="model"
      :type="type"
      @input="onInput"
      :min="min"
      :max="max"
      :step="step"
      :aria-invalid="Boolean(error) || undefined"
      :aria-describedby="hint || error ? `${id}-help` : undefined"
      class="rounded-control border bg-paper px-3 py-2 text-sm text-ink outline-none transition focus:border-dawn"
      :class="error ? 'border-clay' : 'border-line'"
    />
    <p v-if="error" :id="`${id}-help`" class="text-sm text-clay">{{ error }}</p>
    <p v-else-if="hint" :id="`${id}-help`" class="text-sm text-ink-soft">{{ hint }}</p>
  </div>
</template>
