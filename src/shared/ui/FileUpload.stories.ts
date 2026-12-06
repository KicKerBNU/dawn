import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import FileUpload from './FileUpload.vue'

const meta = {
  title: 'Shared/FileUpload',
  component: FileUpload,
  tags: ['autodocs'],
} satisfies Meta<typeof FileUpload>

export default meta
type Story = StoryObj<typeof meta>

export const Reference: Story = {
  args: {
    label: 'Reference file',
    buttonLabel: 'Choose a file',
    emptyLabel: 'No file chosen',
    modelValue: '',
    hint: 'The file stays on this computer.',
  },
  render: () => ({
    components: { FileUpload },
    setup: () => ({ value: ref('') }),
    template: `
      <FileUpload
        v-model="value"
        label="Reference file"
        button-label="Choose a file"
        empty-label="No file chosen"
        hint="The file stays on this computer."
      />
    `,
  }),
}
