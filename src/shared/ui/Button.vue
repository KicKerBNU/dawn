<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    type?: 'button' | 'submit'
    disabled?: boolean
  }>(),
  {
    variant: 'primary',
    type: 'button',
    disabled: false,
  },
)

const styles = {
  primary: 'bg-dawn text-ink hover:bg-dawn-deep hover:text-paper-raised',
  secondary: 'border border-line bg-paper-raised text-ink hover:border-dawn',
  ghost: 'text-ink-soft hover:bg-horizon hover:text-ink',
  danger: 'bg-clay text-paper-raised hover:bg-dawn-deep',
} as const
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dawn disabled:pointer-events-none disabled:opacity-50"
    :class="styles[variant]"
  >
    <slot />
  </button>
</template>
