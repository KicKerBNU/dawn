<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useWorkLogStore } from '@/domains/work-log/stores/work-log.store'
import { formatMonth } from '@/shared/lib/dates'
import { formatMoney } from '@/shared/lib/money'
import { formatHours } from '@/shared/lib/number'
import Alert from '@/shared/ui/Alert.vue'
import Button from '@/shared/ui/Button.vue'
import Card from '@/shared/ui/Card.vue'
import Chips from '@/shared/ui/Chips.vue'
import DataTable from '@/shared/ui/DataTable.vue'
import EmptyState from '@/shared/ui/EmptyState.vue'
import Icon from '@/shared/ui/Icon.vue'
import Modal from '@/shared/ui/Modal.vue'
import PageHeader from '@/shared/ui/PageHeader.vue'
import Pagination from '@/shared/ui/Pagination.vue'
import ProgressBar from '@/shared/ui/ProgressBar.vue'
import SectionTitle from '@/shared/ui/SectionTitle.vue'
import Tabs from '@/shared/ui/Tabs.vue'
import Tooltip from '@/shared/ui/Tooltip.vue'
import { useToast } from '@/shared/ui/toast'
import EarningForm from '../components/EarningForm.vue'
import { buildMonthComparisons } from '../services/comparison'
import { useEarningsStore } from '../stores/earnings.store'
import type { Currency, EarningDraft, MonthComparison } from '../types'

const { t, locale } = useI18n()
const toast = useToast()
const earnings = useEarningsStore()
const workLog = useWorkLogStore()
const saving = ref(false)
const saveError = ref(false)
const tab = ref(earnings.entries.length > 0 || workLog.entries.length === 0 ? 'payments' : 'comparison')
const currencyFilter = ref<'all' | Currency>('all')
const page = ref(1)
const pageSize = 6
const pendingId = ref('')

const rows = computed(() => buildMonthComparisons(workLog.entries, earnings.entries))
const showEmpty = computed(() => earnings.entries.length === 0 && workLog.entries.length === 0)
const tabs = computed(() => [
  { id: 'payments', label: t('earnings.tabPayments') },
  { id: 'comparison', label: t('earnings.tabComparison') },
])
const columns = computed(() => [
  { key: 'month', label: t('earnings.month') },
  { key: 'source', label: t('earnings.source') },
  { key: 'amount', label: t('earnings.amount') },
])
const filtered = computed(() =>
  earnings.entries.filter((entry) => currencyFilter.value === 'all' || entry.currency === currencyFilter.value),
)
const pages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)))
const tableRows = computed(() =>
  filtered.value.slice((page.value - 1) * pageSize, page.value * pageSize).map((entry) => ({
    id: entry.id,
    month: formatMonth(entry.month, locale.value),
    source: entry.source || formatMoney(entry.amount, entry.currency, locale.value),
    amount: formatMoney(entry.amount, entry.currency, locale.value),
  })),
)

watch([filtered, pages], () => {
  if (page.value > pages.value) page.value = pages.value
})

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
    toast.push(t('earnings.added'), 'success')
  } catch {
    saveError.value = true
  } finally {
    saving.value = false
  }
}

async function remove() {
  if (!pendingId.value) return
  saveError.value = false
  try {
    await earnings.remove(pendingId.value)
    pendingId.value = ''
    toast.push(t('earnings.removed'), 'success')
  } catch {
    saveError.value = true
  }
}
</script>

<template>
  <section class="grid gap-300">
    <PageHeader
      :title="t('earnings.title')"
      :description="t('earnings.description')"
      :breadcrumb-label="t('common.breadcrumb')"
      :crumbs="[
        { label: t('app.name'), to: { name: 'today' } },
        { label: t('earnings.title') },
      ]"
    />
    <Card>
      <SectionTitle :title="t('earnings.formTitle')" />
      <div class="mt-200">
        <EarningForm :saving="saving" @submit="onSubmit" />
      </div>
      <Alert v-if="saveError" class="mt-150" tone="error">{{ t('app.saveError') }}</Alert>
    </Card>

    <EmptyState v-if="showEmpty" :title="t('earnings.emptyTitle')" :body="t('earnings.emptyBody')" />

    <Tabs v-if="earnings.entries.length > 0 || rows.length > 0" v-model="tab" :tabs="tabs" :label="t('earnings.tabsLabel')">
      <Card v-if="tab === 'payments' && earnings.entries.length > 0">
        <SectionTitle :title="t('earnings.paymentsTitle')" />
        <div class="mt-150 flex flex-wrap gap-100">
          <Chips :label="t('earnings.all')" :active="currencyFilter === 'all'" @select="currencyFilter = 'all'" />
          <Chips label="USD" :active="currencyFilter === 'USD'" @select="currencyFilter = 'USD'" />
          <Chips label="BRL" :active="currencyFilter === 'BRL'" @select="currencyFilter = 'BRL'" />
        </div>
        <div class="mt-150">
          <DataTable :columns="columns" :rows="tableRows">
            <template #actions="{ row }">
              <Button variant="ghost" @click="pendingId = row.id">{{ t('earnings.delete') }}</Button>
            </template>
          </DataTable>
        </div>
        <div v-if="filtered.length > pageSize" class="mt-150">
          <Pagination
            :page="page"
            :pages="pages"
            :label="t('earnings.pagination')"
            :page-label="t('common.page', { page, pages })"
            :previous-label="t('common.previous')"
            :next-label="t('common.next')"
            @update:page="page = $event"
          />
        </div>
      </Card>

      <section v-else-if="tab === 'comparison' && rows.length > 0" class="grid gap-150">
        <div class="flex items-center gap-100">
          <SectionTitle :title="t('earnings.comparisonTitle')" />
          <Tooltip :text="t('earnings.rateHint')">
            <Icon name="info" :label="t('earnings.rateLabel')" />
          </Tooltip>
        </div>
        <Card v-for="row in rows" :key="`${row.month}-${row.currency ?? 'none'}`">
          <div class="flex flex-wrap items-baseline justify-between gap-150">
            <h3 class="font-display text-24 text-grey-500">{{ formatMonth(row.month, locale) }}</h3>
            <p class="font-display text-24 text-grey-500">
              {{ row.currency ? formatMoney(row.earnings, row.currency, locale) : t('today.noEarnings') }}
            </p>
          </div>
          <div class="mt-200">
            <ProgressBar :value="barWidth(row)" />
          </div>
          <dl class="mt-200 grid gap-100 text-14 tablet:grid-cols-2">
            <div>
              <dt class="text-grey-200">{{ t('earnings.hoursLabel') }}</dt>
              <dd class="font-semibold text-grey-500">{{ t('common.hoursShort', { count: formatHours(row.hours, locale) }) }}</dd>
            </div>
            <div>
              <dt class="text-grey-200">{{ t('earnings.rateLabel') }}</dt>
              <dd class="font-semibold text-grey-500">
                {{ row.currency && row.hourlyRate != null ? formatMoney(row.hourlyRate, row.currency, locale) : t('today.emptyRate') }}
              </dd>
            </div>
          </dl>
        </Card>
      </section>
    </Tabs>
    <Modal :open="Boolean(pendingId)" :title="t('earnings.confirm')" :close-label="t('common.close')" @close="pendingId = ''">
      <template #actions>
        <Button variant="ghost" @click="pendingId = ''">{{ t('common.cancel') }}</Button>
        <Button variant="danger" @click="remove">{{ t('earnings.confirm') }}</Button>
      </template>
    </Modal>
  </section>
</template>
