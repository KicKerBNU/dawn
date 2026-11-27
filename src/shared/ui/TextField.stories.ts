import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import TextField from './TextField.vue'

const meta = {
  title: 'Shared/TextField',
  component: TextField,
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

export const Hours: Story = {
  args: { label: 'Hours worked', modelValue: '1.5', hint: 'Use decimals for part of an hour.' },
  render: () => ({
    components: { TextField },
    setup: () => ({ value: ref('1.5') }),
    template: `<TextField v-model="value" label="Hours worked" hint="Use decimals for part of an hour." />`,
  }),
}

export const WithError: Story = {
  args: { label: 'Hours worked', modelValue: '30', error: 'Enter hours from 0 to 24' },
  render: () => ({
    components: { TextField },
    setup: () => ({ value: ref('30') }),
    template: `<TextField v-model="value" label="Hours worked" error="Enter hours from 0 to 24" />`,
  }),
}
