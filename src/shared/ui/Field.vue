<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    inputId: string
    hint?: string
    error?: string
    hideLabel?: boolean
  }>(),
  {
    hint: '',
    error: '',
    hideLabel: false,
  },
)
</script>

<template>
  <div class="grid gap-100">
    <label :for="inputId" class="text-14 font-semibold text-grey-500" :class="hideLabel ? 'sr-only' : ''">{{ label }}</label>
    <slot />
    <p v-if="error" :id="`${inputId}-help`" class="text-14 text-error-300">{{ error }}</p>
    <p v-else-if="hint" :id="`${inputId}-help`" class="text-14 text-grey-200">{{ hint }}</p>
  </div>
</template>
