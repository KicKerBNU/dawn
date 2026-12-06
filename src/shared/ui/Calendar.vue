<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { todayISO } from '@/shared/lib/dates'
import Icon from './Icon.vue'
import { monthCells, monthNames, monthValue, parseMonth, shiftMonth, weekdayLabels } from './calendar'

const props = withDefaults(
  defineProps<{
    locale?: string
    mode?: 'date' | 'month'
  }>(),
  {
    locale: 'en-US',
    mode: 'date',
  },
)

const model = defineModel<string>({ required: true })
const emit = defineEmits<{ pick: [] }>()
const visible = ref(monthValue(model.value))

watch(model, (value) => {
  visible.value = monthValue(value)
})

const title = computed(() => {
  const { year, month } = parseMonth(visible.value)
  return new Intl.DateTimeFormat(props.locale, { month: 'long', year: 'numeric' }).format(new Date(year, month - 1, 1))
})
const weeks = computed(() => weekdayLabels(props.locale))
const days = computed(() => monthCells(visible.value))
const months = computed(() => monthNames(props.locale))
const today = todayISO()

function select(value: string) {
  model.value = props.mode === 'month' ? monthValue(value) : value
  emit('pick')
}

function move(delta: number) {
  visible.value = shiftMonth(visible.value, props.mode === 'month' ? delta * 12 : delta)
}

function monthSelected(index: number) {
  const selected = parseMonth(model.value)
  const shown = parseMonth(visible.value)
  return selected.year === shown.year && selected.month === index + 1
}
</script>

<template>
  <div class="grid gap-150">
    <div class="flex items-center justify-between gap-100">
      <button type="button" class="cursor-pointer rounded-800 border-0 bg-transparent p-50 text-grey-500 hover:bg-grey-25" @click="move(-1)">
        <Icon name="chevron-left" />
      </button>
      <p class="text-14 font-semibold text-grey-500">{{ mode === 'month' ? parseMonth(visible).year : title }}</p>
      <button type="button" class="cursor-pointer rounded-800 border-0 bg-transparent p-50 text-grey-500 hover:bg-grey-25" @click="move(1)">
        <Icon name="chevron-right" />
      </button>
    </div>
    <div v-if="mode === 'month'" class="grid grid-cols-3 gap-50">
      <button
        v-for="(name, index) in months"
        :key="name"
        type="button"
        class="cursor-pointer rounded-150 border-0 px-100 py-100 text-14 font-display font-semibold"
        :class="monthSelected(index) ? 'bg-company-300 text-neutral-0' : 'bg-transparent text-grey-500 hover:bg-company-25'"
        @click="select(`${parseMonth(visible).year}-${String(index + 1).padStart(2, '0')}`)"
      >
        {{ name }}
      </button>
    </div>
    <div v-else class="grid grid-cols-7 gap-50">
      <span v-for="day in weeks" :key="day" class="text-center text-12 font-semibold text-grey-200">{{ day }}</span>
      <button
        v-for="cell in days"
        :key="cell.iso"
        type="button"
        class="grid size-400 cursor-pointer place-items-center rounded-800 border-0 font-display text-14"
        :class="[
          cell.iso === model ? 'bg-company-300 text-neutral-0' : cell.outside ? 'bg-transparent text-grey-100' : 'bg-transparent text-grey-500 hover:bg-company-25',
          cell.iso === today && cell.iso !== model ? 'ring-2 ring-company-300' : '',
        ]"
        @click="select(cell.iso)"
      >
        {{ cell.label }}
      </button>
    </div>
  </div>
</template>
