import type { Meta, StoryObj } from '@storybook/vue3-vite'
import DataTable from './DataTable.vue'

const columns = [
  { key: 'month', label: 'Month' },
  { key: 'source', label: 'Source' },
  { key: 'amount', label: 'Amount' },
]
const rows = [
  { id: '1', month: 'November 2026', source: 'Salary', amount: '$1,200.00' },
  { id: '2', month: 'November 2026', source: 'Client', amount: 'R$800.00' },
]

const meta = {
  title: 'Shared/DataTable',
  component: DataTable,
  tags: ['autodocs'],
} satisfies Meta<typeof DataTable>

export default meta
type Story = StoryObj<typeof meta>

export const Payments: Story = {
  args: { columns, rows },
}
