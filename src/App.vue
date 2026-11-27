<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import AppShell from '@/app/layouts/AppShell.vue'
import { useSessionStore } from '@/app/stores/session.store'
import { useI18n } from 'vue-i18n'
import Button from '@/shared/ui/Button.vue'
import Card from '@/shared/ui/Card.vue'

const { t } = useI18n()
const session = useSessionStore()

onMounted(() => {
  void session.load()
})
</script>

<template>
  <div v-if="session.loading && !session.ready" class="grid min-h-dvh place-items-center bg-paper text-ink-soft">
    {{ t('common.loading') }}
  </div>
  <div v-else-if="session.error && !session.ready" class="grid min-h-dvh place-items-center bg-paper px-4">
    <Card>
      <p class="max-w-sm text-ink">{{ t('app.loadError') }}</p>
      <div class="mt-4">
        <Button @click="session.load()">{{ t('app.retry') }}</Button>
      </div>
    </Card>
  </div>
  <AppShell v-else>
    <RouterView />
  </AppShell>
</template>
