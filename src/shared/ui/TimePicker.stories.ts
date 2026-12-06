import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import TimePicker from './TimePicker.vue'

const meta = {
  title: 'Shared/TimePicker',
  component: TimePicker,
  tags: ['autodocs'],
} satisfies Meta<typeof TimePicker>

export default meta
type Story = StoryObj<typeof meta>

export const SendAt: Story = {
  args: { label: 'Send at', modelValue: '09:00' },
  render: () => ({
    components: { TimePicker },
    setup: () => ({ value: ref('09:00') }),
    template: '<TimePicker v-model="value" label="Send at" />',
  }),
}
