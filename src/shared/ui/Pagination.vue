<script setup lang="ts">
import Button from './Button.vue'

defineProps<{
  page: number
  pages: number
  label: string
  pageLabel: string
  previousLabel: string
  nextLabel: string
}>()

defineEmits<{ 'update:page': [page: number] }>()
</script>

<template>
  <nav class="flex items-center justify-between gap-150" :aria-label="label">
    <Button type="button" variant="secondary" :disabled="page <= 1" @click="$emit('update:page', page - 1)">
      {{ previousLabel }}
    </Button>
    <p class="text-14 text-grey-200">{{ pageLabel }}</p>
    <Button type="button" variant="secondary" :disabled="page >= pages" @click="$emit('update:page', page + 1)">
      {{ nextLabel }}
    </Button>
  </nav>
</template>
