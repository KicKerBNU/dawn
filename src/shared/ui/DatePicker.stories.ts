import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import DatePicker from './DatePicker.vue'

const meta = {
  title: 'Shared/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Day: Story = {
  args: { label: 'Date', modelValue: '2026-11-27', locale: 'en-US' },
  render: () => ({
    components: { DatePicker },
    setup: () => ({ value: ref('2026-11-27') }),
    template: '<DatePicker v-model="value" label="Date" locale="en-US" />',
  }),
}

export const Month: Story = {
  args: { label: 'Month', modelValue: '2026-11', mode: 'month', locale: 'en-US' },
  render: () => ({
    components: { DatePicker },
    setup: () => ({ value: ref('2026-11') }),
    template: '<DatePicker v-model="value" label="Month" mode="month" locale="en-US" />',
  }),
}
