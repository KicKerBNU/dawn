<script setup lang="ts">
defineProps<{
  title: string
  body: string
}>()
</script>

<template>
  <div class="rounded-200 border border-dashed border-grey-50 bg-neutral-0 px-250 py-400 text-center">
    <h2 class="header-3 text-grey-500">{{ title }}</h2>
    <p class="body-small mx-auto mt-100 max-w-md text-grey-200">{{ body }}</p>
    <div v-if="$slots.default" class="mt-200">
      <slot />
    </div>
  </div>
</template>
