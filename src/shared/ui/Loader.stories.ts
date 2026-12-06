import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Loader from './Loader.vue'

const meta = {
  title: 'Shared/Loader',
  component: Loader,
  tags: ['autodocs'],
} satisfies Meta<typeof Loader>

export default meta
type Story = StoryObj<typeof meta>

export const Loading: Story = {
  args: { label: 'Loading Dawn', size: 'lg' },
}
