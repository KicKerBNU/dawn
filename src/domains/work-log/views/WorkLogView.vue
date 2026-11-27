<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { formatMonth } from '@/shared/lib/dates'
import Button from '@/shared/ui/Button.vue'
import EmptyState from '@/shared/ui/EmptyState.vue'
import PageHeader from '@/shared/ui/PageHeader.vue'
import SectionTitle from '@/shared/ui/SectionTitle.vue'
import WorkLogItem from '../components/WorkLogItem.vue'
import { useWorkLogStore } from '../stores/work-log.store'
import type { WorkLog } from '../types'

const { t, locale } = useI18n()
const router = useRouter()
const workLog = useWorkLogStore()
const saveError = ref(false)

const groups = computed(() => {
  const grouped = new Map<string, WorkLog[]>()
  for (const entry of workLog.entries) {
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
  } catch {
    saveError.value = true
  }
}
</script>

<template>
  <section class="grid gap-6">
    <PageHeader :title="t('workLog.title')" :description="t('workLog.description')" />
    <p v-if="saveError" class="text-sm text-clay">{{ t('app.saveError') }}</p>
    <EmptyState v-if="workLog.entries.length === 0" :title="t('workLog.emptyTitle')" :body="t('workLog.emptyBody')">
      <Button @click="router.push({ name: 'today' })">{{ t('workLog.emptyAction') }}</Button>
    </EmptyState>
    <section v-for="[month, entries] in groups" :key="month" class="grid gap-3">
      <SectionTitle :title="formatMonth(month, locale)" />
      <WorkLogItem v-for="entry in entries" :key="entry.id" :entry="entry" @delete="remove(entry.id)" />
    </section>
  </section>
</template>
