<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useValidationMessage } from '@/shared/i18n/validation-message'
import { currentMonth } from '@/shared/lib/dates'
import Button from '@/shared/ui/Button.vue'
import Select from '@/shared/ui/Select.vue'
import TextField from '@/shared/ui/TextField.vue'
import { currencies, type EarningDraft } from '../types'
import { validateEarning } from '../services/comparison'

defineProps<{ saving: boolean }>()
const emit = defineEmits<{ submit: [draft: EarningDraft] }>()
const { t } = useI18n()
const message = useValidationMessage()

const month = ref(currentMonth())
const amount = ref('')
const currency = ref<(typeof currencies)[number]>('USD')
const source = ref('')
const errors = ref<Record<string, string>>({})

const currencyOptions = computed(() => currencies.map((item) => ({ value: item, label: item })))

function onSubmit() {
  const amountText = String(amount.value ?? '').trim().replace(',', '.')
  const parsed = validateEarning({
    month: month.value,
    amount: amountText === '' ? Number.NaN : Number(amountText),
    currency: currency.value,
    source: source.value,
  })
  if (!parsed.ok) {
    errors.value = parsed.errors
    return
  }
  errors.value = {}
  emit('submit', parsed.value)
}
</script>

<template>
  <form class="grid gap-4" novalidate @submit.prevent="onSubmit">
    <div class="grid gap-4 sm:grid-cols-3">
      <TextField v-model="month" name="month" type="month" :label="t('earnings.month')" :error="message(errors.month)" />
      <TextField
        v-model="amount"
        name="amount"
        type="number"
        min="0"
        step="0.01"
        :label="t('earnings.amount')"
        :error="message(errors.amount)"
      />
      <Select v-model="currency" :label="t('earnings.currency')" :options="currencyOptions" :error="message(errors.currency)" />
    </div>
    <TextField v-model="source" name="source" :label="t('earnings.source')" :hint="t('earnings.sourceHint')" :error="message(errors.source)" />
    <div>
      <Button type="submit" :disabled="saving">{{ saving ? t('common.saving') : t('earnings.add') }}</Button>
    </div>
  </form>
</template>
