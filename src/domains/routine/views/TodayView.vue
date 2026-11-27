<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { buildMonthComparisons } from '@/domains/earnings/services/comparison'
import { useEarningsStore } from '@/domains/earnings/stores/earnings.store'
import WorkEntryForm from '@/domains/work-log/components/WorkEntryForm.vue'
import { useWorkLogStore } from '@/domains/work-log/stores/work-log.store'
import type { WorkLogDraft } from '@/domains/work-log/types'
import { todayISO } from '@/shared/lib/dates'
import { formatMoney } from '@/shared/lib/money'
import { formatHours } from '@/shared/lib/number'
import Badge from '@/shared/ui/Badge.vue'
import Card from '@/shared/ui/Card.vue'
import PageHeader from '@/shared/ui/PageHeader.vue'
import SectionTitle from '@/shared/ui/SectionTitle.vue'
import Stat from '@/shared/ui/Stat.vue'
import { summarizeMonth } from '../services/summary'

const { t, locale } = useI18n()
const workLog = useWorkLogStore()
const earnings = useEarningsStore()
const selectedDate = ref(todayISO())
const saving = ref(false)
const saveError = ref(false)

const entry = computed(() => workLog.entryByDate(selectedDate.value))
const summary = computed(() =>
  summarizeMonth(
    buildMonthComparisons(workLog.entries, earnings.entries).filter((row) => row.month === selectedDate.value.slice(0, 7)),
  ),
)

const hoursValue = computed(() => t('common.hoursShort', { count: formatHours(summary.value.hours, locale.value) }))
const earningsValue = computed(() => {
  const current = summary.value
  if (current.kind === 'single' && current.currency) return formatMoney(current.earnings, current.currency, locale.value)
  if (current.kind === 'mixed') return t('today.mixed')
  return t('today.noEarnings')
})
const rateValue = computed(() => {
  const current = summary.value
  if (current.kind === 'single' && current.currency && current.hourlyRate != null) {
    return formatMoney(current.hourlyRate, current.currency, locale.value)
  }
  if (current.kind === 'mixed') return t('today.mixed')
  return t('today.emptyRate')
})

async function onSubmit(draft: WorkLogDraft) {
  saving.value = true
  saveError.value = false
  try {
    await workLog.save(draft)
  } catch {
    saveError.value = true
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="grid gap-6">
    <PageHeader :title="t('today.title')" :description="t('today.description')" />
    <div class="grid gap-3 sm:grid-cols-3">
      <Stat :label="t('today.monthHours')" :value="hoursValue" />
      <Stat :label="t('today.monthEarnings')" :value="earningsValue" />
      <Stat :label="t('today.monthRate')" :value="rateValue" />
    </div>
    <Card>
      <div class="mb-4 flex items-center justify-between gap-3">
        <SectionTitle :title="t('today.formTitle')" />
        <Badge v-if="entry" tone="moss">{{ t('today.saved') }}</Badge>
      </div>
      <WorkEntryForm
        :date="selectedDate"
        :entry="entry"
        :saving="saving"
        @update:date="selectedDate = $event"
        @submit="onSubmit"
      />
      <p v-if="saveError" class="mt-3 text-sm text-clay">{{ t('app.saveError') }}</p>
    </Card>
  </section>
</template>
