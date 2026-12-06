import { ref } from 'vue'

export type ToastTone = 'info' | 'success' | 'warning' | 'error'

export interface ToastItem {
  id: number
  message: string
  tone: ToastTone
}

const items = ref<ToastItem[]>([])
let nextId = 0

export function useToast() {
  function push(message: string, tone: ToastTone = 'info') {
    const id = nextId
    nextId += 1
    items.value = [...items.value, { id, message, tone }]
    setTimeout(() => dismiss(id), 4000)
  }

  function dismiss(id: number) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  return { items, push, dismiss }
}
