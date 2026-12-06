<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import Breadcrumb from './Breadcrumb.vue'

withDefaults(
  defineProps<{
    title: string
    description?: string
    crumbs?: { label: string; to?: RouteLocationRaw }[]
    breadcrumbLabel?: string
  }>(),
  {
    description: '',
    crumbs: () => [],
    breadcrumbLabel: 'Breadcrumb',
  },
)
</script>

<template>
  <header class="grid gap-150">
    <Breadcrumb v-if="crumbs.length > 0" :items="crumbs" :label="breadcrumbLabel" />
    <div>
      <h1 class="header-1 text-grey-500">{{ title }}</h1>
      <p v-if="description" class="body-regular mt-100 max-w-2xl text-grey-200">{{ description }}</p>
    </div>
  </header>
</template>
