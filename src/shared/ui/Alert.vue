<script setup lang="ts">
import Icon from './Icon.vue'
import type { IconName } from './icons'

withDefaults(defineProps<{ tone?: 'info' | 'success' | 'warning' | 'error' }>(), {
  tone: 'info',
})

const tones = {
  info: { box: 'border-info-300 bg-info-25 text-info-500', icon: 'info' },
  success: { box: 'border-success-300 bg-success-25 text-success-500', icon: 'success' },
  warning: { box: 'border-warning-400 bg-warning-25 text-warning-500', icon: 'warning' },
  error: { box: 'border-error-300 bg-error-25 text-error-400', icon: 'error' },
} as const satisfies Record<string, { box: string; icon: IconName }>
</script>

<template>
  <div role="alert" class="flex items-start gap-150 rounded-150 border px-150 py-150" :class="tones[tone].box">
    <Icon :name="tones[tone].icon" />
    <div class="text-14">
      <slot />
    </div>
  </div>
</template>
