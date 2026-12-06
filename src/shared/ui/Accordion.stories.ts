import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Accordion from './Accordion.vue'

const items = [
  { id: 'pain', title: 'Pain points', content: 'The build did not fail when a screen skipped the tokens.' },
  { id: 'learned', title: 'Remember', content: 'One entry per day. Updating the same date keeps the original time.' },
]

const meta = {
  title: 'Shared/Accordion',
  component: Accordion,
  tags: ['autodocs'],
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const DayNotes: Story = {
  args: { items },
  render: () => ({
    components: { Accordion },
    setup: () => ({ items }),
    template: '<Accordion :items="items" />',
  }),
}
