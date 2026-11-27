import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Stat from './Stat.vue'

const meta = {
  title: 'Shared/Stat',
  component: Stat,
  args: {
    label: 'Hours this month',
    value: '12.5 h',
  },
} satisfies Meta<typeof Stat>

export default meta
type Story = StoryObj<typeof meta>

export const Hours: Story = {}
