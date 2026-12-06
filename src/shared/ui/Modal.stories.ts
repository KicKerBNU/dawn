import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Button from './Button.vue'
import Modal from './Modal.vue'

const meta = {
  title: 'Shared/Modal',
  component: Modal,
  tags: ['autodocs'],
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

export const DeleteDay: Story = {
  args: { open: false, title: 'Delete this day', closeLabel: 'Close' },
  render: () => ({
    components: { Button, Modal },
    setup: () => ({ open: ref(false) }),
    template: `
      <div>
        <Button variant="danger" @click="open = true">Delete this day</Button>
        <Modal :open="open" title="Delete this day" close-label="Close" @close="open = false">
          This removes the day from the log.
          <template #actions>
            <Button variant="ghost" @click="open = false">Cancel</Button>
            <Button variant="danger" @click="open = false">Delete this day</Button>
          </template>
        </Modal>
      </div>
    `,
  }),
}
