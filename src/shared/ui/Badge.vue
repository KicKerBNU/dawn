<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'dawn' | 'moss' | 'clay' | 'gold' | 'ink' }>(), {
  tone: 'dawn',
})

const styles = {
  dawn: 'bg-company-25 text-company-500',
  moss: 'bg-success-25 text-success-400',
  clay: 'bg-error-25 text-error-400',
  gold: 'bg-warning-25 text-warning-500',
  ink: 'bg-grey-50 text-grey-500',
} as const
</script>

<template>
  <span class="inline-flex items-center rounded-800 px-100 py-50 text-12 font-semibold" :class="styles[tone]">
    <slot />
  </span>
</template>
