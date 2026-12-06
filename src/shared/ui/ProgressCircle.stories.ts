import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ProgressCircle from './ProgressCircle.vue'

const meta = {
  title: 'Shared/ProgressCircle',
  component: ProgressCircle,
  tags: ['autodocs'],
} satisfies Meta<typeof ProgressCircle>

export default meta
type Story = StoryObj<typeof meta>

export const Hours: Story = {
  args: { value: 42, max: 160, label: '42 h' },
}
