<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import AppShell from '@/app/layouts/AppShell.vue'
import { useSessionStore } from '@/app/stores/session.store'
import { useI18n } from 'vue-i18n'
import Alert from '@/shared/ui/Alert.vue'
import Button from '@/shared/ui/Button.vue'
import Card from '@/shared/ui/Card.vue'
import Loader from '@/shared/ui/Loader.vue'

const { t } = useI18n()
const session = useSessionStore()

onMounted(() => {
  void session.load()
})
</script>

<template>
  <div v-if="session.loading && !session.ready" class="grid min-h-dvh place-items-center bg-grey-25">
    <Loader size="lg" :label="t('common.loading')" />
  </div>
  <div v-else-if="session.error && !session.ready" class="grid min-h-dvh place-items-center bg-grey-25 px-200">
    <Card>
      <Alert tone="error">{{ t('app.loadError') }}</Alert>
      <div class="mt-200">
        <Button @click="session.load()">{{ t('app.retry') }}</Button>
      </div>
    </Card>
  </div>
  <AppShell v-else>
    <RouterView />
  </AppShell>
</template>
