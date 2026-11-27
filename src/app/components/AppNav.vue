<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

defineProps<{ variant: 'side' | 'bar' }>()

const route = useRoute()
const { t } = useI18n()

const items = [
  { name: 'today', label: 'nav.today' },
  { name: 'work', label: 'nav.work' },
  { name: 'earnings', label: 'nav.earnings' },
  { name: 'reminders', label: 'nav.reminders' },
] as const
</script>

<template>
  <nav :class="variant === 'side' ? 'grid gap-1' : 'grid grid-cols-4'" :aria-label="t('nav.today')">
    <RouterLink
      v-for="item in items"
      :key="item.name"
      :to="{ name: item.name }"
      class="rounded-control font-medium"
      :class="[
        route.name === item.name ? 'bg-horizon text-dawn-deep' : 'text-ink-soft',
        variant === 'bar' ? 'px-1 py-2 text-center text-xs' : 'px-3 py-2 text-sm',
      ]"
      :aria-current="route.name === item.name ? 'page' : undefined"
    >
      {{ t(item.label) }}
    </RouterLink>
  </nav>
</template>
