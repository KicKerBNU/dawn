import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Checkbox from './Checkbox.vue'

const meta = {
  title: 'Shared/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const NotesOnly: Story = {
  args: { label: 'Only days with notes', modelValue: true },
  render: () => ({
    components: { Checkbox },
    setup: () => ({ value: ref(true) }),
    template: '<Checkbox v-model="value" label="Only days with notes" />',
  }),
}
