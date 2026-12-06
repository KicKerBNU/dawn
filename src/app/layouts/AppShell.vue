<script setup lang="ts">
import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import AppNav from '@/app/components/AppNav.vue'
import LanguageSwitch from '@/app/components/LanguageSwitch.vue'
import Avatar from '@/shared/ui/Avatar.vue'
import Toast from '@/shared/ui/Toast.vue'

const route = useRoute()
const { t, locale } = useI18n()

watchEffect(() => {
  void locale.value
  const titleKey = route.meta.titleKey || 'app.name'
  document.title = `${t(titleKey)} · ${t('app.name')}`
})
</script>

<template>
  <div class="min-h-dvh bg-grey-25 text-grey-500">
    <div class="h-50 bg-company-300" />
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:absolute focus:left-200 focus:top-200 focus:z-10 focus:rounded-150 focus:bg-neutral-0 focus:px-150 focus:py-100"
    >
      {{ t('common.skip') }}
    </a>
    <div class="mx-auto grid max-w-6xl gap-300 px-200 py-250 tablet:grid-cols-[15rem_1fr] tablet:px-300">
      <aside class="hidden tablet:grid tablet:content-start tablet:gap-300">
        <div class="flex items-center gap-150">
          <Avatar :name="t('app.name')" />
          <div>
            <p class="font-display text-32 text-grey-500">{{ t('app.name') }}</p>
            <p class="mt-100 text-14 text-grey-200">{{ t('app.tagline') }}</p>
          </div>
        </div>
        <AppNav variant="side" />
        <LanguageSwitch />
      </aside>
      <div>
        <header class="mb-250 flex items-center justify-between tablet:hidden">
          <div class="flex items-center gap-150">
            <Avatar :name="t('app.name')" />
            <p class="font-display text-32 text-grey-500">{{ t('app.name') }}</p>
          </div>
          <LanguageSwitch />
        </header>
        <main id="main" class="pb-800 tablet:pb-300">
          <slot />
        </main>
      </div>
    </div>
    <div class="fixed inset-x-0 bottom-0 border-t border-grey-50 bg-neutral-0 tablet:hidden">
      <AppNav variant="bar" />
    </div>
    <Toast />
  </div>
</template>
