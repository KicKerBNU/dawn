import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Slider from './Slider.vue'

const meta = {
  title: 'Shared/Slider',
  component: Slider,
  tags: ['autodocs'],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Hours: Story = {
  args: { label: 'Hours worked', modelValue: 6, min: 0, max: 24, step: 0.25 },
  render: () => ({
    components: { Slider },
    setup: () => ({ value: ref(6) }),
    template: '<Slider v-model="value" label="Hours worked" :min="0" :max="24" :step="0.25" />',
  }),
}
