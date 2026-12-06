import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import TextInput from './TextInput.vue'

const meta = {
  title: 'Shared/TextInput',
  component: TextInput,
  tags: ['autodocs'],
} satisfies Meta<typeof TextInput>

export default meta
type Story = StoryObj<typeof meta>

export const Hours: Story = {
  args: { label: 'Hours worked', modelValue: '1.5', hint: 'Use decimals for part of an hour.' },
  render: () => ({
    components: { TextInput },
    setup: () => ({ value: ref('1.5') }),
    template: `<TextInput v-model="value" label="Hours worked" hint="Use decimals for part of an hour." />`,
  }),
}

export const WithError: Story = {
  args: { label: 'Hours worked', modelValue: '30', error: 'Enter hours from 0 to 24' },
  render: () => ({
    components: { TextInput },
    setup: () => ({ value: ref('30') }),
    template: `<TextInput v-model="value" label="Hours worked" error="Enter hours from 0 to 24" />`,
  }),
}
