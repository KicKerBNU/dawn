<script setup lang="ts">
import { iconPaths, type IconName } from './icons'

withDefaults(
  defineProps<{
    name: IconName
    label?: string
    filled?: boolean
  }>(),
  {
    label: '',
    filled: false,
  },
)
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    class="size-200 shrink-0"
    :aria-hidden="label ? undefined : true"
    :aria-label="label || undefined"
    :fill="filled ? 'currentColor' : 'none'"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path :d="iconPaths[name]" />
  </svg>
</template>
