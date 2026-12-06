<script setup lang="ts">
import { nextTick, useTemplateRef, watch } from 'vue'
import Icon from './Icon.vue'

const props = defineProps<{
  open: boolean
  title: string
  closeLabel: string
}>()

const emit = defineEmits<{ close: [] }>()
const panel = useTemplateRef<HTMLElement>('panel')

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  async (open) => {
    if (!open) return
    await nextTick()
    panel.value?.focus()
  },
)
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-20" @keydown="onKey">
      <button type="button" class="blur-dark absolute inset-0 cursor-pointer border-0" :aria-label="closeLabel" @click="emit('close')" />
      <aside
        ref="panel"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        class="elevation-2 absolute inset-y-0 right-0 flex h-dvh w-full max-w-md flex-col gap-200 bg-neutral-0 p-250 outline-none"
      >
        <div class="flex items-center justify-between gap-150">
          <h2 class="header-4 text-grey-500">{{ title }}</h2>
          <button type="button" class="cursor-pointer rounded-800 border-0 bg-transparent p-50 text-grey-500 hover:bg-grey-25" :aria-label="closeLabel" @click="emit('close')">
            <Icon name="close" />
          </button>
        </div>
        <div class="grid gap-150 text-14 text-grey-500">
          <slot />
        </div>
      </aside>
    </div>
  </Teleport>
</template>
