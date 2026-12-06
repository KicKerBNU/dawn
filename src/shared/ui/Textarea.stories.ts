import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Textarea from './Textarea.vue'

const meta = {
  title: 'Shared/Textarea',
  component: Textarea,
  tags: ['autodocs'],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Learned: Story = {
  args: {
    label: 'What I learned',
    modelValue: '',
    hint: 'What you must remember the next time you touch this project.',
  },
  render: () => ({
    components: { Textarea },
    setup: () => ({ value: ref('') }),
    template: `<Textarea v-model="value" label="What I learned" hint="What you must remember the next time you touch this project." />`,
  }),
}
