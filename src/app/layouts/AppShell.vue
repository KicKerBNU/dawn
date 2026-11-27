<script setup lang="ts">
import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import AppNav from '@/app/components/AppNav.vue'
import LanguageSwitch from '@/app/components/LanguageSwitch.vue'

const route = useRoute()
const { t, locale } = useI18n()

watchEffect(() => {
  void locale.value
  const titleKey = route.meta.titleKey || 'app.name'
  document.title = `${t(titleKey)} · ${t('app.name')}`
})
</script>

<template>
  <div class="min-h-dvh bg-paper text-ink">
    <div class="h-1.5 bg-dawn" />
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-control focus:bg-paper-raised focus:px-3 focus:py-2"
    >
      {{ t('common.skip') }}
    </a>
    <div class="mx-auto grid max-w-6xl gap-6 px-4 py-5 md:grid-cols-[15rem_1fr] md:px-6">
      <aside class="hidden md:grid md:content-start md:gap-6">
        <div>
          <p class="font-display text-3xl text-ink">{{ t('app.name') }}</p>
          <p class="mt-2 text-sm text-ink-soft">{{ t('app.tagline') }}</p>
        </div>
        <AppNav variant="side" />
        <LanguageSwitch />
      </aside>
      <div>
        <header class="mb-5 flex items-center justify-between md:hidden">
          <p class="font-display text-3xl text-ink">{{ t('app.name') }}</p>
          <LanguageSwitch />
        </header>
        <main id="main" class="pb-24 md:pb-6">
          <slot />
        </main>
      </div>
    </div>
    <div class="fixed inset-x-0 bottom-0 border-t border-line bg-paper-raised md:hidden">
      <AppNav variant="bar" />
    </div>
  </div>
</template>
