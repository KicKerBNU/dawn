import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Chips from './Chips.vue'

const meta = {
  title: 'Shared/Chips',
  component: Chips,
  tags: ['autodocs'],
} satisfies Meta<typeof Chips>

export default meta
type Story = StoryObj<typeof meta>

export const Currencies: Story = {
  args: { label: 'USD', active: true },
  render: () => ({
    components: { Chips },
    setup: () => ({ current: ref('USD') }),
    template: `
      <div class="flex gap-100">
        <Chips label="All" :active="current === 'all'" @select="current = 'all'" />
        <Chips label="USD" :active="current === 'USD'" @select="current = 'USD'" />
        <Chips label="BRL" :active="current === 'BRL'" @select="current = 'BRL'" />
      </div>
    `,
  }),
}
