import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import RadioButton from './RadioButton.vue'

const options = [
  { value: 'USD', label: 'USD' },
  { value: 'BRL', label: 'BRL' },
]

const meta = {
  title: 'Shared/RadioButton',
  component: RadioButton,
  tags: ['autodocs'],
} satisfies Meta<typeof RadioButton>

export default meta
type Story = StoryObj<typeof meta>

export const Currency: Story = {
  args: { label: 'Currency', options, modelValue: 'USD' },
  render: () => ({
    components: { RadioButton },
    setup: () => ({ value: ref('USD'), options }),
    template: '<RadioButton v-model="value" label="Currency" :options="options" />',
  }),
}
