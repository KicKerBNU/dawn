import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Icon from './Icon.vue'
import { iconNames } from './icons'

const meta = {
  title: 'Shared/Icon',
  component: Icon,
  tags: ['autodocs'],
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Set: Story = {
  args: { name: 'calendar' },
  render: () => ({
    components: { Icon },
    setup: () => ({ iconNames }),
    template: `
      <div class="flex flex-wrap gap-150 text-grey-500">
        <Icon v-for="name in iconNames" :key="name" :name="name" :label="name" />
      </div>
    `,
  }),
}
