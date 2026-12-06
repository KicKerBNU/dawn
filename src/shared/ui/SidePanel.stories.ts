import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Button from './Button.vue'
import SidePanel from './SidePanel.vue'

const meta = {
  title: 'Shared/SidePanel',
  component: SidePanel,
  tags: ['autodocs'],
} satisfies Meta<typeof SidePanel>

export default meta
type Story = StoryObj<typeof meta>

export const Reminder: Story = {
  args: { open: false, title: 'How the reminder works', closeLabel: 'Close' },
  render: () => ({
    components: { Button, SidePanel },
    setup: () => ({ open: ref(false) }),
    template: `
      <div>
        <Button variant="secondary" @click="open = true">How the reminder works</Button>
        <SidePanel :open="open" title="How the reminder works" close-label="Close" @close="open = false">
          <p>The API sends one message during the two minutes after the chosen time.</p>
        </SidePanel>
      </div>
    `,
  }),
}
