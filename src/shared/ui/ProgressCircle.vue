<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  value: number
  max: number
  label: string
}>()

const radius = 20
const circumference = 2 * Math.PI * radius
const ratio = computed(() => {
  if (props.max <= 0) return 0
  return Math.max(0, Math.min(1, props.value / props.max))
})
const dash = computed(() => `${ratio.value * circumference} ${circumference}`)
</script>

<template>
  <div class="grid justify-items-center gap-50">
    <svg viewBox="0 0 48 48" class="size-600" role="img" :aria-label="label">
      <circle cx="24" cy="24" r="20" class="fill-none stroke-grey-50" stroke-width="4" />
      <circle
        cx="24"
        cy="24"
        r="20"
        class="fill-none stroke-company-300"
        stroke-width="4"
        stroke-linecap="round"
        :stroke-dasharray="dash"
        transform="rotate(-90 24 24)"
      />
    </svg>
    <span class="text-center text-12 font-semibold text-grey-500">{{ label }}</span>
  </div>
</template>
