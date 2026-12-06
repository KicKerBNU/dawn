<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { appLocales, setLocale, type AppLocale } from '@/shared/i18n'
import Button from '@/shared/ui/Button.vue'
import Dropdown from '@/shared/ui/Dropdown.vue'

const { t, locale } = useI18n()

function choose(next: AppLocale) {
  setLocale(next)
}
</script>

<template>
  <Dropdown>
    <template #trigger>
      <Button variant="secondary" :aria-label="t('common.language')">{{ locale === 'en-US' ? 'EN' : 'PT' }}</Button>
    </template>
    <template #default="{ close }">
      <Button
        v-for="item in appLocales"
        :key="item"
        class="w-full"
        :variant="locale === item ? 'secondary' : 'ghost'"
        @click="choose(item); close()"
      >
        {{ item === 'en-US' ? 'EN' : 'PT' }}
      </Button>
    </template>
  </Dropdown>
</template>
