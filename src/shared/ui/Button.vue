<script setup lang="ts">
import Loader from './Loader.vue'

withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    type?: 'button' | 'submit'
    disabled?: boolean
    loading?: boolean
  }>(),
  {
    variant: 'primary',
    type: 'button',
    disabled: false,
    loading: false,
  },
)

const styles = {
  primary: 'border border-transparent bg-company-300 text-neutral-0 hover:bg-company-400',
  secondary: 'border border-grey-50 bg-neutral-0 text-grey-500 hover:border-company-300',
  ghost: 'border border-transparent text-grey-200 hover:bg-grey-25 hover:text-grey-500',
  danger: 'border border-transparent bg-error-300 text-neutral-0 hover:bg-error-400',
} as const
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="inline-flex cursor-pointer items-center justify-center gap-100 rounded-800 px-200 py-100 text-14 font-display font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-company-300 disabled:pointer-events-none disabled:opacity-50"
    :class="styles[variant]"
  >
    <Loader v-if="loading" />
    <slot />
  </button>
</template>
