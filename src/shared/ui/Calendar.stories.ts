import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Calendar from './Calendar.vue'

const meta = {
  title: 'Shared/Calendar',
  component: Calendar,
  tags: ['autodocs'],
} satisfies Meta<typeof Calendar>

export default meta
type Story = StoryObj<typeof meta>

export const Date: Story = {
  args: { modelValue: '2026-11-27', locale: 'en-US', mode: 'date' },
  render: () => ({
    components: { Calendar },
    setup: () => ({ value: ref('2026-11-27') }),
    template: '<Calendar v-model="value" locale="en-US" />',
  }),
}

export const Month: Story = {
  args: { modelValue: '2026-11', locale: 'en-US', mode: 'month' },
  render: () => ({
    components: { Calendar },
    setup: () => ({ value: ref('2026-11') }),
    template: '<Calendar v-model="value" locale="en-US" mode="month" />',
  }),
}
