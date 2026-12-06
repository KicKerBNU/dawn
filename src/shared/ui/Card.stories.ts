import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Card from './Card.vue'

const meta = {
  title: 'Shared/Card',
  component: Card,
  tags: ['autodocs'],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Note: Story = {
  render: () => ({
    components: { Card },
    template: '<Card><p class="text-14 text-grey-500">One entry for each day.</p></Card>',
  }),
}
