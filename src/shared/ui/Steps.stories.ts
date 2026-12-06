import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Steps from './Steps.vue'

const items = [
  { label: 'Log the day', state: 'complete' as const },
  { label: 'Add income', state: 'current' as const },
  { label: 'Read the rate', state: 'upcoming' as const },
]

const meta = {
  title: 'Shared/Steps',
  component: Steps,
  tags: ['autodocs'],
} satisfies Meta<typeof Steps>

export default meta
type Story = StoryObj<typeof meta>

export const Routine: Story = {
  args: { items, label: 'Dawn routine' },
}
