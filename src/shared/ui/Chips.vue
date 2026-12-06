<script setup lang="ts">
import Icon from './Icon.vue'

withDefaults(
  defineProps<{
    label: string
    active?: boolean
    removable?: boolean
    removeLabel?: string
  }>(),
  {
    active: false,
    removable: false,
    removeLabel: 'Remove',
  },
)

defineEmits<{
  select: []
  remove: []
}>()
</script>

<template>
  <span
    class="inline-flex items-center gap-50 rounded-800 px-100 py-50 text-12 font-semibold"
    :class="active ? 'bg-company-300 text-neutral-0' : 'bg-grey-50 text-grey-500'"
  >
    <button type="button" class="cursor-pointer border-0 bg-transparent font-display text-current" @click="$emit('select')">{{ label }}</button>
    <button v-if="removable" type="button" class="cursor-pointer border-0 bg-transparent font-display text-current" :aria-label="removeLabel" @click="$emit('remove')">
      <Icon name="close" />
    </button>
  </span>
</template>
