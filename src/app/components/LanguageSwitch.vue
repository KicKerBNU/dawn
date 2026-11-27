<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { appLocales, setLocale, type AppLocale } from '@/shared/i18n'
import Button from '@/shared/ui/Button.vue'

const { t, locale } = useI18n()

function choose(next: AppLocale) {
  setLocale(next)
}
</script>

<template>
  <div class="flex gap-1" role="group" :aria-label="t('common.language')">
    <Button
      v-for="item in appLocales"
      :key="item"
      :variant="locale === item ? 'secondary' : 'ghost'"
      @click="choose(item)"
    >
      {{ item === 'en-US' ? 'EN' : 'PT' }}
    </Button>
  </div>
</template>
