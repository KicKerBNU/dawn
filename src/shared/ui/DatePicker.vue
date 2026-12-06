<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useId } from 'vue'
import { formatDateLabel } from './calendar'
import Calendar from './Calendar.vue'
import Field from './Field.vue'
import Icon from './Icon.vue'

const props = withDefaults(
  defineProps<{
    label: string
    locale?: string
    mode?: 'date' | 'month'
    hint?: string
    error?: string
  }>(),
  {
    locale: 'en-US',
    mode: 'date',
    hint: '',
    error: '',
  },
)

const model = defineModel<string>({ required: true })
const open = ref(false)
const root = ref<HTMLElement | null>(null)
const id = useId()
const formatted = computed(() => (model.value ? formatDateLabel(model.value, props.locale, props.mode) : ''))

function close() {
  open.value = false
}

function onDocument(event: MouseEvent) {
  if (!root.value?.contains(event.target as Node)) close()
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

onMounted(() => {
  document.addEventListener('click', onDocument)
  document.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocument)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div ref="root" class="relative">
    <Field :label="label" :input-id="id" :hint="hint" :error="error">
      <button
        :id="id"
        type="button"
        class="flex w-full cursor-pointer items-center justify-between rounded-150 border bg-grey-25 px-150 py-100 text-left text-14 font-display text-grey-500 outline-none transition focus:border-company-300"
        :class="error ? 'border-error-300' : 'border-grey-50'"
        :aria-expanded="open"
        :aria-describedby="hint || error ? `${id}-help` : undefined"
        @click="open = !open"
      >
        {{ formatted }}
        <Icon name="calendar" />
      </button>
    </Field>
    <div v-if="open" class="elevation-1 absolute z-10 mt-50 w-full rounded-200 border border-grey-50 bg-neutral-0 p-150">
      <Calendar v-model="model" :locale="locale" :mode="mode" @pick="close" />
    </div>
  </div>
</template>
