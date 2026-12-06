import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Button from './Button.vue'
import Toast from './Toast.vue'
import { useToast } from './toast'

const meta = {
  title: 'Shared/Toast',
  component: Toast,
  tags: ['autodocs'],
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

export const Saved: Story = {
  render: () => ({
    components: { Button, Toast },
    setup: () => {
      const toast = useToast()
      return { show: () => toast.push('Reminder saved', 'success') }
    },
    template: `
      <div>
        <Button @click="show">Save reminder</Button>
        <Toast />
      </div>
    `,
  }),
}
