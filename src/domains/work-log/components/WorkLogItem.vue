<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatLongDate } from '@/shared/lib/dates'
import { formatHours } from '@/shared/lib/number'
import Badge from '@/shared/ui/Badge.vue'
import Button from '@/shared/ui/Button.vue'
import Card from '@/shared/ui/Card.vue'
import type { WorkLog } from '../types'

defineProps<{ entry: WorkLog }>()
const emit = defineEmits<{ delete: [] }>()
const { t, locale } = useI18n()
const confirming = ref(false)
</script>

<template>
  <Card>
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 class="font-display text-xl text-ink">{{ formatLongDate(entry.date, locale) }}</h3>
        <Badge class="mt-2" tone="dawn">{{ t('common.hoursShort', { count: formatHours(entry.hours, locale) }) }}</Badge>
      </div>
      <div class="flex gap-2">
        <Button v-if="!confirming" variant="ghost" @click="confirming = true">{{ t('workLog.delete') }}</Button>
        <template v-else>
          <Button variant="danger" @click="emit('delete')">{{ t('workLog.confirm') }}</Button>
          <Button variant="ghost" @click="confirming = false">{{ t('common.cancel') }}</Button>
        </template>
      </div>
    </div>
    <dl class="mt-4 grid gap-3">
      <div>
        <dt class="text-sm font-medium text-clay">{{ t('workLog.pain') }}</dt>
        <dd class="mt-1 whitespace-pre-wrap text-sm text-ink">{{ entry.painPoints || t('common.emptyField') }}</dd>
      </div>
      <div>
        <dt class="text-sm font-medium text-moss">{{ t('workLog.learned') }}</dt>
        <dd class="mt-1 whitespace-pre-wrap text-sm text-ink">{{ entry.learned || t('common.emptyField') }}</dd>
      </div>
      <div v-if="entry.notes">
        <dt class="text-sm font-medium text-ink-soft">{{ t('workLog.notes') }}</dt>
        <dd class="mt-1 whitespace-pre-wrap text-sm text-ink">{{ entry.notes }}</dd>
      </div>
    </dl>
  </Card>
</template>
