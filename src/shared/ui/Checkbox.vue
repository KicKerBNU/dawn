<script setup lang="ts">
defineProps<{ label: string }>()
const model = defineModel<boolean>({ required: true })
</script>

<template>
  <label class="flex cursor-pointer items-center gap-3 text-sm font-medium text-ink">
    <input v-model="model" type="checkbox" class="size-4 accent-dawn" />
    <span>{{ label }}</span>
  </label>
</template>
