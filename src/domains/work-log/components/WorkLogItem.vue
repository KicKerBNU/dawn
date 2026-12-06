<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatLongDate } from '@/shared/lib/dates'
import { formatHours } from '@/shared/lib/number'
import Accordion from '@/shared/ui/Accordion.vue'
import Badge from '@/shared/ui/Badge.vue'
import Button from '@/shared/ui/Button.vue'
import Card from '@/shared/ui/Card.vue'
import Modal from '@/shared/ui/Modal.vue'
import Rating from '@/shared/ui/Rating.vue'
import type { WorkLog } from '../types'

const props = defineProps<{ entry: WorkLog }>()
const emit = defineEmits<{ delete: [] }>()
const { t, locale } = useI18n()
const confirming = ref(false)
const sections = computed(() => {
  const items = [
    { id: 'pain', title: t('workLog.pain'), content: props.entry.painPoints || t('common.emptyField') },
    { id: 'learned', title: t('workLog.learned'), content: props.entry.learned || t('common.emptyField') },
  ]
  if (props.entry.notes) items.push({ id: 'notes', title: t('workLog.notes'), content: props.entry.notes })
  return items
})
const dayLength = computed(() => Math.max(0, Math.min(5, Math.round(props.entry.hours / 1.6))))
</script>

<template>
  <Card>
    <div class="flex flex-wrap items-start justify-between gap-150">
      <div>
        <h3 class="font-display text-20 text-grey-500">{{ formatLongDate(entry.date, locale) }}</h3>
        <Badge class="mt-100" tone="dawn">{{ t('common.hoursShort', { count: formatHours(entry.hours, locale) }) }}</Badge>
      </div>
      <div class="flex items-center gap-150">
        <Rating :model-value="dayLength" readonly :label="t('workLog.intensity')" />
        <Button variant="ghost" @click="confirming = true">{{ t('workLog.delete') }}</Button>
      </div>
    </div>
    <div class="mt-100">
      <Accordion :items="sections" />
    </div>
    <Modal :open="confirming" :title="t('workLog.confirm')" :close-label="t('common.close')" @close="confirming = false">
      {{ formatLongDate(entry.date, locale) }}
      <template #actions>
        <Button variant="ghost" @click="confirming = false">{{ t('common.cancel') }}</Button>
        <Button variant="danger" @click="emit('delete')">{{ t('workLog.confirm') }}</Button>
      </template>
    </Modal>
  </Card>
</template>
