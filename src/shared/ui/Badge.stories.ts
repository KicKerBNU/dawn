import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Badge from './Badge.vue'

const meta = {
  title: 'Shared/Badge',
  component: Badge,
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Logged: Story = {
  render: () => ({
    components: { Badge },
    template: '<Badge tone="moss">Logged</Badge>',
  }),
}

export const Earnings: Story = {
  render: () => ({
    components: { Badge },
    template: '<Badge tone="gold">USD</Badge>',
  }),
}
