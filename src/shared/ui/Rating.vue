<script setup lang="ts">
import Icon from './Icon.vue'

const props = withDefaults(
  defineProps<{
    label: string
    max?: number
    readonly?: boolean
  }>(),
  {
    max: 5,
    readonly: false,
  },
)

const model = defineModel<number>({ default: 0 })
const stars = computedStars()

function computedStars() {
  return Array.from({ length: props.max }, (_, index) => index + 1)
}

function choose(value: number) {
  if (!props.readonly) model.value = value
}
</script>

<template>
  <div class="grid gap-50" role="radiogroup" :aria-label="label">
    <span class="text-14 font-semibold text-grey-500">{{ label }}</span>
    <div class="flex gap-50">
      <button
        v-for="star in stars"
        :key="star"
        type="button"
        role="radio"
        class="cursor-pointer rounded-800 border-0 bg-transparent p-50 disabled:cursor-default"
        :class="star <= model ? 'text-warning-400' : 'text-grey-50'"
        :aria-checked="model === star"
        :disabled="readonly"
        @click="choose(star)"
      >
        <Icon name="star" :filled="star <= model" />
      </button>
    </div>
  </div>
</template>
