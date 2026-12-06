import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Alert from './Alert.vue'

const meta = {
  title: 'Shared/Alert',
  component: Alert,
  tags: ['autodocs'],
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Error: Story = {
  args: { tone: 'error' },
  render: () => ({
    components: { Alert },
    template: `<Alert tone="error">Couldn't save. Check that the API is still running.</Alert>`,
  }),
}

export const Success: Story = {
  args: { tone: 'success' },
  render: () => ({
    components: { Alert },
    template: '<Alert tone="success">Reminder saved</Alert>',
  }),
}
