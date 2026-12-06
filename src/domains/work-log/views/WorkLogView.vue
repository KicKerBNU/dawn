<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { formatMonth } from '@/shared/lib/dates'
import Alert from '@/shared/ui/Alert.vue'
import Button from '@/shared/ui/Button.vue'
import Checkbox from '@/shared/ui/Checkbox.vue'
import EmptyState from '@/shared/ui/EmptyState.vue'
import PageHeader from '@/shared/ui/PageHeader.vue'
import Pagination from '@/shared/ui/Pagination.vue'
import SectionTitle from '@/shared/ui/SectionTitle.vue'
import { useToast } from '@/shared/ui/toast'
import WorkLogItem from '../components/WorkLogItem.vue'
import { useWorkLogStore } from '../stores/work-log.store'
import type { WorkLog } from '../types'

const { t, locale } = useI18n()
const router = useRouter()
const workLog = useWorkLogStore()
const toast = useToast()
const saveError = ref(false)
const notesOnly = ref(false)
const page = ref(1)
const pageSize = 6

const filtered = computed(() => workLog.entries.filter((entry) => !notesOnly.value || entry.notes.trim().length > 0))
const pages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)))
const visibleEntries = computed(() => filtered.value.slice((page.value - 1) * pageSize, page.value * pageSize))

watch([filtered, pages], () => {
  if (page.value > pages.value) page.value = pages.value
})

const groups = computed(() => {
  const grouped = new Map<string, WorkLog[]>()
  for (const entry of visibleEntries.value) {
    const month = entry.date.slice(0, 7)
    const list = grouped.get(month) ?? []
    list.push(entry)
    grouped.set(month, list)
  }
  return [...grouped.entries()]
})

async function remove(id: string) {
  saveError.value = false
  try {
    await workLog.remove(id)
    toast.push(t('workLog.removed'), 'success')
  } catch {
    saveError.value = true
  }
}
</script>

<template>
  <section class="grid gap-300">
    <PageHeader
      :title="t('workLog.title')"
      :description="t('workLog.description')"
      :breadcrumb-label="t('common.breadcrumb')"
      :crumbs="[
        { label: t('app.name'), to: { name: 'today' } },
        { label: t('workLog.title') },
      ]"
    />
    <Alert v-if="saveError" tone="error">{{ t('app.saveError') }}</Alert>
    <EmptyState v-if="workLog.entries.length === 0" :title="t('workLog.emptyTitle')" :body="t('workLog.emptyBody')">
      <Button @click="router.push({ name: 'today' })">{{ t('workLog.emptyAction') }}</Button>
    </EmptyState>
    <Checkbox v-if="workLog.entries.length > 0" v-model="notesOnly" :label="t('workLog.notesOnly')" />
    <section v-for="[month, entries] in groups" :key="month" class="grid gap-150">
      <SectionTitle :title="formatMonth(month, locale)" />
      <WorkLogItem v-for="entry in entries" :key="entry.id" :entry="entry" @delete="remove(entry.id)" />
    </section>
    <Pagination
      v-if="filtered.length > pageSize"
      :page="page"
      :pages="pages"
      :label="t('workLog.pagination')"
      :page-label="t('common.page', { page, pages })"
      :previous-label="t('common.previous')"
      :next-label="t('common.next')"
      @update:page="page = $event"
    />
  </section>
</template>
