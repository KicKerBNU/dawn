import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Select from './Select.vue'

const options = [
  { value: 'UTC', label: 'UTC' },
  { value: 'America/Sao_Paulo', label: 'America/Sao_Paulo' },
]

const meta = {
  title: 'Shared/Select',
  component: Select,
  tags: ['autodocs'],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Timezone: Story = {
  args: { label: 'Timezone', options, modelValue: 'UTC', hint: 'The API checks this timezone while yarn dev is running.' },
  render: () => ({
    components: { Select },
    setup: () => ({ value: ref('UTC'), options }),
    template: `<Select v-model="value" label="Timezone" :options="options" hint="The API checks this timezone while yarn dev is running." />`,
  }),
}
