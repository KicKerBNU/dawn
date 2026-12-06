<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import Icon from '@/shared/ui/Icon.vue'
import type { IconName } from '@/shared/ui/icons'

defineProps<{ variant: 'side' | 'bar' }>()

const route = useRoute()
const { t } = useI18n()

const items: { name: 'today' | 'work' | 'earnings' | 'reminders'; label: string; icon: IconName }[] = [
  { name: 'today', label: 'nav.today', icon: 'calendar' },
  { name: 'work', label: 'nav.work', icon: 'clock' },
  { name: 'earnings', label: 'nav.earnings', icon: 'star' },
  { name: 'reminders', label: 'nav.reminders', icon: 'check' },
]
</script>

<template>
  <nav :class="variant === 'side' ? 'grid gap-50' : 'grid grid-cols-4'" :aria-label="t('nav.today')">
    <RouterLink
      v-for="item in items"
      :key="item.name"
      :to="{ name: item.name }"
      class="flex items-center gap-100 rounded-150 font-semibold"
      :class="[
        route.name === item.name ? 'bg-company-25 text-company-500' : 'text-grey-200',
        variant === 'bar' ? 'flex-col px-50 py-100 text-center text-12' : 'px-150 py-100 text-14',
      ]"
      :aria-current="route.name === item.name ? 'page' : undefined"
    >
      <Icon :name="item.icon" />
      {{ t(item.label) }}
    </RouterLink>
  </nav>
</template>
