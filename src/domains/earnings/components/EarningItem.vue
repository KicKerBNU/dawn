<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatMonth } from '@/shared/lib/dates'
import { formatMoney } from '@/shared/lib/money'
import Button from '@/shared/ui/Button.vue'
import type { MonthlyEarning } from '../types'

defineProps<{ entry: MonthlyEarning }>()
const emit = defineEmits<{ delete: [] }>()
const { t, locale } = useI18n()
const confirming = ref(false)
</script>

<template>
  <li class="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3 last:border-b-0">
    <div>
      <p class="font-medium text-ink">{{ formatMonth(entry.month, locale) }}</p>
      <p class="text-sm text-ink-soft">{{ entry.source || formatMoney(entry.amount, entry.currency, locale) }}</p>
    </div>
    <div class="flex items-center gap-3">
      <p class="font-display text-lg text-ink">{{ formatMoney(entry.amount, entry.currency, locale) }}</p>
      <Button v-if="!confirming" variant="ghost" @click="confirming = true">{{ t('earnings.delete') }}</Button>
      <template v-else>
        <Button variant="danger" @click="emit('delete')">{{ t('earnings.confirm') }}</Button>
        <Button variant="ghost" @click="confirming = false">{{ t('common.cancel') }}</Button>
      </template>
    </div>
  </li>
</template>
