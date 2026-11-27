<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useWorkLogStore } from '@/domains/work-log/stores/work-log.store'
import { formatMonth } from '@/shared/lib/dates'
import { formatMoney } from '@/shared/lib/money'
import { formatHours } from '@/shared/lib/number'
import Card from '@/shared/ui/Card.vue'
import EmptyState from '@/shared/ui/EmptyState.vue'
import PageHeader from '@/shared/ui/PageHeader.vue'
import SectionTitle from '@/shared/ui/SectionTitle.vue'
import EarningForm from '../components/EarningForm.vue'
import EarningItem from '../components/EarningItem.vue'
import { buildMonthComparisons } from '../services/comparison'
import { useEarningsStore } from '../stores/earnings.store'
import type { EarningDraft, MonthComparison } from '../types'

const { t, locale } = useI18n()
const earnings = useEarningsStore()
const workLog = useWorkLogStore()
const saving = ref(false)
const saveError = ref(false)

const rows = computed(() => buildMonthComparisons(workLog.entries, earnings.entries))
const showEmpty = computed(() => earnings.entries.length === 0 && workLog.entries.length === 0)

function barWidth(row: MonthComparison) {
  const max = Math.max(
    ...rows.value.filter((item) => item.currency === row.currency).map((item) => item.earnings),
    0,
  )
  if (max <= 0) return 0
  return Math.max(0, Math.min(100, (row.earnings / max) * 100))
}

async function onSubmit(draft: EarningDraft) {
  saving.value = true
  saveError.value = false
  try {
    await earnings.save(draft)
  } catch {
    saveError.value = true
  } finally {
    saving.value = false
  }
}

async function remove(id: string) {
  saveError.value = false
  try {
    await earnings.remove(id)
  } catch {
    saveError.value = true
  }
}
</script>

<template>
  <section class="grid gap-6">
    <PageHeader :title="t('earnings.title')" :description="t('earnings.description')" />
    <Card>
      <SectionTitle :title="t('earnings.formTitle')" />
      <div class="mt-4">
        <EarningForm :saving="saving" @submit="onSubmit" />
      </div>
      <p v-if="saveError" class="mt-3 text-sm text-clay">{{ t('app.saveError') }}</p>
    </Card>

    <EmptyState v-if="showEmpty" :title="t('earnings.emptyTitle')" :body="t('earnings.emptyBody')" />

    <Card v-if="earnings.entries.length > 0">
      <SectionTitle :title="t('earnings.paymentsTitle')" />
      <ul class="mt-2">
        <EarningItem v-for="entry in earnings.entries" :key="entry.id" :entry="entry" @delete="remove(entry.id)" />
      </ul>
    </Card>

    <section v-if="rows.length > 0" class="grid gap-3">
      <SectionTitle :title="t('earnings.comparisonTitle')" />
      <p class="text-sm text-ink-soft">{{ t('earnings.rateHint') }}</p>
      <Card v-for="row in rows" :key="`${row.month}-${row.currency ?? 'none'}`">
        <div class="flex flex-wrap items-baseline justify-between gap-3">
          <h3 class="font-display text-2xl text-ink">{{ formatMonth(row.month, locale) }}</h3>
          <p class="font-display text-2xl text-ink">
            {{ row.currency ? formatMoney(row.earnings, row.currency, locale) : t('today.noEarnings') }}
          </p>
        </div>
        <div class="mt-4 h-2 overflow-hidden rounded-full bg-horizon">
          <div class="h-full bg-dawn" :style="{ width: `${barWidth(row)}%` }" />
        </div>
        <dl class="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          <div>
            <dt class="text-ink-soft">{{ t('earnings.hoursLabel') }}</dt>
            <dd class="font-medium text-ink">{{ t('common.hoursShort', { count: formatHours(row.hours, locale) }) }}</dd>
          </div>
          <div>
            <dt class="text-ink-soft">{{ t('earnings.rateLabel') }}</dt>
            <dd class="font-medium text-ink">
              {{ row.currency && row.hourlyRate != null ? formatMoney(row.hourlyRate, row.currency, locale) : t('today.emptyRate') }}
            </dd>
          </div>
        </dl>
      </Card>
    </section>
  </section>
</template>
