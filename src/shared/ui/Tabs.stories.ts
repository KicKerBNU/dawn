import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Tabs from './Tabs.vue'

const tabs = [
  { id: 'payments', label: 'Payments' },
  { id: 'comparison', label: 'Comparison' },
]

const meta = {
  title: 'Shared/Tabs',
  component: Tabs,
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Earnings: Story = {
  args: { tabs, modelValue: 'payments', label: 'Earnings' },
  render: () => ({
    components: { Tabs },
    setup: () => ({ tab: ref('payments'), tabs }),
    template: `
      <Tabs v-model="tab" :tabs="tabs" label="Earnings">
        <p class="text-14 text-grey-500">{{ tab === 'payments' ? 'Payments for this month.' : 'Hours against what you were paid.' }}</p>
      </Tabs>
    `,
  }),
}
