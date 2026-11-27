<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'dawn' | 'moss' | 'clay' | 'gold' | 'ink' }>(), {
  tone: 'dawn',
})

const styles = {
  dawn: 'bg-horizon text-dawn-deep',
  moss: 'bg-moss-soft text-moss',
  clay: 'bg-clay-soft text-clay',
  gold: 'bg-gold-soft text-gold',
  ink: 'bg-line text-ink',
} as const
</script>

<template>
  <span class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium" :class="styles[tone]">
    <slot />
  </span>
</template>
