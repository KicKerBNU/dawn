<script setup lang="ts">
defineProps<{ text: string }>()
</script>

<template>
  <span class="group relative inline-flex" tabindex="0">
    <slot />
    <span
      role="tooltip"
      class="invisible absolute bottom-full left-0 z-10 mb-50 max-w-sm rounded-150 bg-grey-500 px-150 py-100 text-14 text-neutral-0 group-focus:visible group-hover:visible"
    >
      {{ text }}
    </span>
  </span>
</template>
