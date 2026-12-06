<script setup lang="ts">
defineProps<{ label: string }>()
const model = defineModel<boolean>({ required: true })
</script>

<template>
  <label class="flex cursor-pointer items-center justify-between gap-150 text-14 font-semibold text-grey-500">
    <span>{{ label }}</span>
    <input v-model="model" type="checkbox" class="sr-only" />
    <span class="inline-flex h-300 w-500 items-center rounded-800 p-50" :class="model ? 'bg-company-300' : 'bg-grey-50'">
      <span class="size-200 rounded-800 bg-neutral-0 transition" :style="{ transform: model ? 'translateX(1rem)' : 'translateX(0)' }" />
    </span>
  </label>
</template>
