<script setup lang="ts">
import Alert from './Alert.vue'
import { useToast } from './toast'

const { items, dismiss } = useToast()
</script>

<template>
  <div class="fixed top-200 right-200 z-20 grid w-full max-w-sm gap-100">
    <button
      v-for="item in items"
      :key="item.id"
      type="button"
      class="cursor-pointer border-0 bg-transparent text-left font-display"
      @click="dismiss(item.id)"
    >
      <Alert :tone="item.tone">{{ item.message }}</Alert>
    </button>
  </div>
</template>
