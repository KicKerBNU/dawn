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
import Alert from '@/shared/ui/Alert.vue'
import Badge from '@/shared/ui/Badge.vue'
import Card from '@/shared/ui/Card.vue'
import PageHeader from '@/shared/ui/PageHeader.vue'
import ProgressCircle from '@/shared/ui/ProgressCircle.vue'
import SectionTitle from '@/shared/ui/SectionTitle.vue'
import Stat from '@/shared/ui/Stat.vue'
import Steps from '@/shared/ui/Steps.vue'
import { useToast } from '@/shared/ui/toast'
import { summarizeMonth } from '../services/summary'

const { t, locale } = useI18n()
const toast = useToast()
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

const steps = computed(() => {
  const logged = Boolean(entry.value)
  const paid = summary.value.kind !== 'none'
  const rated = summary.value.hourlyRate != null
  return [
    { label: t('today.stepLog'), state: logged ? 'complete' as const : 'current' as const },
    { label: t('today.stepIncome'), state: paid ? 'complete' as const : logged ? 'current' as const : 'upcoming' as const },
    { label: t('today.stepRate'), state: rated ? 'complete' as const : paid ? 'current' as const : 'upcoming' as const },
  ]
})

async function onSubmit(draft: WorkLogDraft) {
  saving.value = true
  saveError.value = false
  try {
    await workLog.save(draft)
    toast.push(t('today.saved'), 'success')
  } catch {
    saveError.value = true
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="grid gap-300">
    <PageHeader
      :title="t('today.title')"
      :description="t('today.description')"
      :breadcrumb-label="t('common.breadcrumb')"
      :crumbs="[
        { label: t('app.name'), to: { name: 'today' } },
        { label: t('today.title') },
      ]"
    />
    <Steps :items="steps" :label="t('today.stepsLabel')" />
    <div class="flex items-center gap-200">
      <ProgressCircle :value="summary.hours" :max="160" :label="hoursValue" />
      <div class="grid flex-1 gap-150 tablet:grid-cols-3">
      <Stat :label="t('today.monthHours')" :value="hoursValue" />
      <Stat :label="t('today.monthEarnings')" :value="earningsValue" />
      <Stat :label="t('today.monthRate')" :value="rateValue" />
      </div>
    </div>
    <Card>
      <div class="mb-200 flex items-center justify-between gap-150">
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
      <Alert v-if="saveError" class="mt-150" tone="error">{{ t('app.saveError') }}</Alert>
    </Card>
  </section>
</template>
