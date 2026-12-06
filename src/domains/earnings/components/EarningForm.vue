<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useValidationMessage } from '@/shared/i18n/validation-message'
import { currentMonth } from '@/shared/lib/dates'
import Button from '@/shared/ui/Button.vue'
import DatePicker from '@/shared/ui/DatePicker.vue'
import RadioButton from '@/shared/ui/RadioButton.vue'
import TextInput from '@/shared/ui/TextInput.vue'
import { currencies, type EarningDraft } from '../types'
import { validateEarning } from '../services/comparison'

defineProps<{ saving: boolean }>()
const emit = defineEmits<{ submit: [draft: EarningDraft] }>()
const { t, locale } = useI18n()
const message = useValidationMessage()

const month = ref(currentMonth())
const amount = ref('')
const currency = ref<(typeof currencies)[number]>('USD')
const source = ref('')
const errors = ref<Record<string, string>>({})

const currencyOptions = computed(() => currencies.map((item) => ({ value: item, label: item })))
const currencyModel = computed({
  get: () => currency.value,
  set(value: string) {
    if (value === 'USD' || value === 'BRL') currency.value = value
  },
})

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
  <form class="grid gap-200" novalidate @submit.prevent="onSubmit">
    <div class="grid gap-200 tablet:grid-cols-2">
      <DatePicker v-model="month" mode="month" :locale="locale" :label="t('earnings.month')" :error="message(errors.month)" />
      <TextInput
        v-model="amount"
        name="amount"
        type="number"
        min="0"
        step="0.01"
        :label="t('earnings.amount')"
        :error="message(errors.amount)"
      />
    </div>
    <RadioButton v-model="currencyModel" :label="t('earnings.currency')" :options="currencyOptions" :error="message(errors.currency)" />
    <TextInput v-model="source" name="source" :label="t('earnings.source')" :hint="t('earnings.sourceHint')" :error="message(errors.source)" />
    <div>
      <Button type="submit" :loading="saving">{{ saving ? t('common.saving') : t('earnings.add') }}</Button>
    </div>
  </form>
</template>
