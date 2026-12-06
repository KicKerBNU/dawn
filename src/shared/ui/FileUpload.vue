<script setup lang="ts">
import { useId, useTemplateRef } from 'vue'
import Button from './Button.vue'
import Field from './Field.vue'
import Icon from './Icon.vue'

withDefaults(
  defineProps<{
    label: string
    buttonLabel: string
    emptyLabel: string
    hint?: string
    error?: string
  }>(),
  {
    hint: '',
    error: '',
  },
)

const model = defineModel<string>({ default: '' })
const id = useId()
const input = useTemplateRef<HTMLInputElement>('input')

function open() {
  input.value?.click()
}

function onChange(event: Event) {
  if (event.target instanceof HTMLInputElement) model.value = event.target.files?.[0]?.name ?? ''
}

function clear() {
  model.value = ''
  if (input.value) input.value.value = ''
}
</script>

<template>
  <Field :label="label" :input-id="id" :hint="hint" :error="error">
    <div class="flex flex-wrap items-center gap-150">
      <input :id="id" ref="input" type="file" class="sr-only" @change="onChange" />
      <Button type="button" variant="secondary" @click="open">
        <Icon name="upload" />
        {{ buttonLabel }}
      </Button>
      <span class="text-14 text-grey-200">{{ model || emptyLabel }}</span>
      <Button v-if="model" type="button" variant="ghost" @click="clear">
        <Icon name="close" />
      </Button>
    </div>
  </Field>
</template>
