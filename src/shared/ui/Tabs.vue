<script setup lang="ts">
defineProps<{
  tabs: { id: string; label: string }[]
  label: string
}>()

const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="grid gap-200">
    <div role="tablist" :aria-label="label" class="flex flex-wrap gap-50 border-b border-grey-50">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        role="tab"
        class="cursor-pointer rounded-t-150 border-0 bg-transparent px-150 py-100 text-14 font-display font-semibold"
        :class="model === tab.id ? 'border-b-2 border-company-300 text-company-500' : 'text-grey-200'"
        :aria-selected="model === tab.id"
        @click="model = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>
    <slot />
  </div>
</template>
