<script setup lang="ts">
defineProps<{ label: string }>()
const model = defineModel<boolean>({ required: true })
</script>

<template>
  <label class="flex cursor-pointer items-center gap-150 text-14 font-semibold text-grey-500">
    <input v-model="model" type="checkbox" class="size-200 accent-company-300" />
    <span>{{ label }}</span>
  </label>
</template>
