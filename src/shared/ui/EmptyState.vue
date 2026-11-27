<script setup lang="ts">
defineProps<{
  title: string
  body: string
}>()
</script>

<template>
  <div class="rounded-card border border-dashed border-line bg-paper-raised px-5 py-8 text-center">
    <h2 class="font-display text-2xl text-ink">{{ title }}</h2>
    <p class="mx-auto mt-2 max-w-md text-sm text-ink-soft">{{ body }}</p>
    <div v-if="$slots.default" class="mt-4">
      <slot />
    </div>
  </div>
</template>
