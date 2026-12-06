<script setup lang="ts">
defineProps<{
  label: string
  value: string
}>()
</script>

<template>
  <div class="elevation-1 rounded-200 border border-grey-50 bg-neutral-0 px-200 py-150">
    <p class="text-14 text-grey-200">{{ label }}</p>
    <p class="mt-50 font-display text-24 wrap-break-word text-grey-500">{{ value }}</p>
  </div>
</template>
