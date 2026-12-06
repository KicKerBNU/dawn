import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Button from './Button.vue'
import EmptyState from './EmptyState.vue'

const meta = {
  title: 'Shared/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const NoDays: Story = {
  args: { title: 'No days logged yet', body: "Today's entry is the first page of the log." },
  render: () => ({
    components: { Button, EmptyState },
    template: `
      <EmptyState title="No days logged yet" body="Today's entry is the first page of the log.">
        <Button>Log today</Button>
      </EmptyState>
    `,
  }),
}
