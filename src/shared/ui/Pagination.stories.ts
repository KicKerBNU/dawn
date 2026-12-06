import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Pagination from './Pagination.vue'

const meta = {
  title: 'Shared/Pagination',
  component: Pagination,
  tags: ['autodocs'],
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const Pages: Story = {
  args: {
    page: 1,
    pages: 3,
    label: 'Pagination',
    pageLabel: 'Page 1 of 3',
    previousLabel: 'Previous',
    nextLabel: 'Next',
  },
  render: () => ({
    components: { Pagination },
    setup: () => ({ page: ref(1) }),
    template: `
      <Pagination
        :page="page"
        :pages="3"
        label="Pagination"
        :page-label="'Page ' + page + ' of 3'"
        previous-label="Previous"
        next-label="Next"
        @update:page="page = $event"
      />
    `,
  }),
}
