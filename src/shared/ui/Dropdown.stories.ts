import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Button from './Button.vue'
import Dropdown from './Dropdown.vue'

const meta = {
  title: 'Shared/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
} satisfies Meta<typeof Dropdown>

export default meta
type Story = StoryObj<typeof meta>

export const Language: Story = {
  render: () => ({
    components: { Button, Dropdown },
    setup: () => ({ locale: ref('EN') }),
    template: `
      <Dropdown>
        <template #trigger>
          <Button variant="secondary">{{ locale }}</Button>
        </template>
        <template #default="{ close }">
          <Button variant="ghost" @click="locale = 'EN'; close()">EN</Button>
          <Button variant="ghost" @click="locale = 'PT'; close()">PT</Button>
        </template>
      </Dropdown>
    `,
  }),
}
