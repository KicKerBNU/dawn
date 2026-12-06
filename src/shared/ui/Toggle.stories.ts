import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Toggle from './Toggle.vue'

const meta = {
  title: 'Shared/Toggle',
  component: Toggle,
  tags: ['autodocs'],
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const DailyEmail: Story = {
  args: { label: 'Send the daily email', modelValue: true },
  render: () => ({
    components: { Toggle },
    setup: () => ({ value: ref(true) }),
    template: '<div class="w-full max-w-sm"><Toggle v-model="value" label="Send the daily email" /></div>',
  }),
}
