<script setup lang="ts">
import { nextTick, useTemplateRef, watch } from 'vue'

const props = defineProps<{
  open: boolean
  title: string
  closeLabel: string
}>()

const emit = defineEmits<{ close: [] }>()
const dialog = useTemplateRef<HTMLElement>('dialog')

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  async (open) => {
    if (!open) return
    await nextTick()
    dialog.value?.focus()
  },
)
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-20 grid place-items-center px-200" @keydown="onKey">
      <button type="button" class="blur-dark absolute inset-0 cursor-pointer border-0" :aria-label="closeLabel" @click="emit('close')" />
      <div
        ref="dialog"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        class="elevation-1 relative z-10 grid w-full max-w-md gap-200 rounded-200 bg-neutral-0 p-250 outline-none"
      >
        <h2 class="header-4 text-grey-500">{{ title }}</h2>
        <div class="text-14 text-grey-500">
          <slot />
        </div>
        <div class="flex justify-end gap-100">
          <slot name="actions" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
