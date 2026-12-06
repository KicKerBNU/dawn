import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Icon from './Icon.vue'
import Tooltip from './Tooltip.vue'

const meta = {
  title: 'Shared/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Rate: Story = {
  args: { text: 'The rate is earnings divided by the hours logged that month.' },
  render: () => ({
    components: { Icon, Tooltip },
    template: `
      <Tooltip text="The rate is earnings divided by the hours logged that month.">
        <Icon name="info" label="Rate hint" />
      </Tooltip>
    `,
  }),
}
