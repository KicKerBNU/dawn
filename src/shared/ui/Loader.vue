<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    size?: 'md' | 'lg'
  }>(),
  {
    label: '',
    size: 'md',
  },
)

const sizes = {
  md: 'size-200',
  lg: 'size-400',
} as const
</script>

<template>
  <span class="inline-flex" role="status">
    <span
      class="animate-spin rounded-800 border-2 border-grey-50 border-t-company-300"
      :class="sizes[size]"
    />
    <span v-if="label" class="sr-only">{{ label }}</span>
  </span>
</template>
