import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Rating from './Rating.vue'

const meta = {
  title: 'Shared/Rating',
  component: Rating,
  tags: ['autodocs'],
} satisfies Meta<typeof Rating>

export default meta
type Story = StoryObj<typeof meta>

export const DayLength: Story = {
  args: { label: 'Day length', modelValue: 4, max: 5 },
  render: () => ({
    components: { Rating },
    setup: () => ({ value: ref(4) }),
    template: '<Rating v-model="value" label="Day length" />',
  }),
}
