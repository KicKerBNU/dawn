<script setup lang="ts">
import { ref } from 'vue'
import Icon from './Icon.vue'

defineProps<{
  items: { id: string; title: string; content: string }[]
}>()

const openId = ref('')

function toggle(id: string) {
  openId.value = openId.value === id ? '' : id
}
</script>

<template>
  <div class="grid">
    <div v-for="item in items" :key="item.id" class="border-b border-grey-50 last:border-b-0">
      <button
        type="button"
        class="flex w-full cursor-pointer items-center justify-between gap-150 border-0 bg-transparent py-150 text-left text-14 font-display font-semibold text-grey-500"
        :aria-expanded="openId === item.id"
        @click="toggle(item.id)"
      >
        {{ item.title }}
        <Icon name="chevron-down" :class="openId === item.id ? 'rotate-180' : ''" />
      </button>
      <p v-if="openId === item.id" class="pb-150 text-14 whitespace-pre-wrap text-grey-500">{{ item.content }}</p>
    </div>
  </div>
</template>
