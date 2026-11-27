<script setup lang="ts">
import { useId } from 'vue'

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
  <div class="grid gap-1.5">
    <label :for="id" class="text-sm font-medium text-ink">{{ label }}</label>
    <textarea
      :id="id"
      v-model="model"
      :rows="rows"
      :aria-invalid="Boolean(error) || undefined"
      :aria-describedby="hint || error ? `${id}-help` : undefined"
      class="resize-y rounded-control border bg-paper px-3 py-2 text-sm text-ink outline-none transition focus:border-dawn"
      :class="error ? 'border-clay' : 'border-line'"
    />
    <p v-if="error" :id="`${id}-help`" class="text-sm text-clay">{{ error }}</p>
    <p v-else-if="hint" :id="`${id}-help`" class="text-sm text-ink-soft">{{ hint }}</p>
  </div>
</template>
