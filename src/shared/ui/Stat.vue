<script setup lang="ts">
defineProps<{
  label: string
  value: string
}>()
</script>

<template>
  <div class="rounded-card border border-line bg-paper-raised px-4 py-3 shadow-card">
    <p class="text-sm text-ink-soft">{{ label }}</p>
    <p class="mt-1 font-display text-2xl wrap-break-word text-ink">{{ value }}</p>
  </div>
</template>
