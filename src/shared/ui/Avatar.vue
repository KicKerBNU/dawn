<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ name: string }>()

const initials = computed(() =>
  props.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join(''),
)
</script>

<template>
  <span
    class="inline-flex size-400 items-center justify-center rounded-800 bg-company-300 text-14 font-bold text-neutral-0"
    role="img"
    :aria-label="name"
  >
    {{ initials }}
  </span>
</template>
