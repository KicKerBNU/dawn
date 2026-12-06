<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

withDefaults(
  defineProps<{
    items: { label: string; to?: RouteLocationRaw }[]
    label?: string
  }>(),
  {
    label: 'Breadcrumb',
  },
)
</script>

<template>
  <nav :aria-label="label">
    <ol class="flex flex-wrap items-center gap-50 text-14">
      <li v-for="(item, index) in items" :key="`${item.label}-${index}`" class="flex items-center gap-50">
        <RouterLink v-if="item.to && index < items.length - 1" :to="item.to" class="font-semibold text-company-400">
          {{ item.label }}
        </RouterLink>
        <span v-else class="font-semibold text-grey-500" aria-current="page">{{ item.label }}</span>
        <span v-if="index < items.length - 1" class="text-grey-100" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>
