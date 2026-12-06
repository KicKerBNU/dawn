<script setup lang="ts">
defineProps<{
  items: { label: string; state: 'complete' | 'current' | 'upcoming' }[]
  label: string
}>()

const styles = {
  complete: 'bg-success-300 text-neutral-0',
  current: 'bg-company-300 text-neutral-0',
  upcoming: 'bg-grey-50 text-grey-200',
} as const
</script>

<template>
  <ol class="grid gap-150 tablet:grid-cols-3" :aria-label="label">
    <li v-for="(item, index) in items" :key="item.label" class="flex items-center gap-100">
      <span class="inline-flex size-400 items-center justify-center rounded-800 text-14 font-bold" :class="styles[item.state]">
        {{ index + 1 }}
      </span>
      <span class="text-14 font-semibold" :class="item.state === 'upcoming' ? 'text-grey-200' : 'text-grey-500'">
        {{ item.label }}
      </span>
    </li>
  </ol>
</template>
