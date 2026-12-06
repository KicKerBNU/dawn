import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Breadcrumb from './Breadcrumb.vue'

const items = [{ label: 'Dawn' }, { label: 'Work log' }]

const meta = {
  title: 'Shared/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
} satisfies Meta<typeof Breadcrumb>

export default meta
type Story = StoryObj<typeof meta>

export const WorkLog: Story = {
  args: { items, label: 'Breadcrumb' },
}
