import { createRouter, createWebHistory } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    titleKey?: string
  }
}

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'today',
      component: () => import('@/domains/routine/views/TodayView.vue'),
      meta: { titleKey: 'today.title' },
    },
    {
      path: '/work',
      name: 'work',
      component: () => import('@/domains/work-log/views/WorkLogView.vue'),
      meta: { titleKey: 'workLog.title' },
    },
    {
      path: '/earnings',
      name: 'earnings',
      component: () => import('@/domains/earnings/views/EarningsView.vue'),
      meta: { titleKey: 'earnings.title' },
    },
    {
      path: '/reminders',
      name: 'reminders',
      component: () => import('@/domains/notifications/views/RemindersView.vue'),
      meta: { titleKey: 'reminders.title' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
