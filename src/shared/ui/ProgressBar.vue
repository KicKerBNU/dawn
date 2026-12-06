<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    label?: string
  }>(),
  {
    label: '',
  },
)

const clamped = computed(() => Math.max(0, Math.min(100, props.value)))
</script>

<template>
  <div class="grid gap-50">
    <p v-if="label" class="text-12 text-grey-200">{{ label }}</p>
    <div
      class="h-50 overflow-hidden rounded-800 bg-company-25"
      role="progressbar"
      :aria-valuenow="Math.round(clamped)"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-label="label || undefined"
    >
      <div class="h-full bg-company-300" :style="{ width: `${clamped}%` }" />
    </div>
  </div>
</template>
