<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <header>
    <h1 class="font-display text-4xl text-ink">{{ title }}</h1>
    <p v-if="description" class="mt-2 max-w-2xl text-ink-soft">{{ description }}</p>
  </header>
</template>
