import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import WorkEntryForm from '@/domains/work-log/components/WorkEntryForm.vue'
import { i18n } from '@/shared/i18n'

describe('WorkEntryForm', () => {
  it('blocks hours above 24', async () => {
    const wrapper = mount(WorkEntryForm, {
      props: { date: '2026-11-27', entry: null, saving: false },
      global: { plugins: [i18n] },
    })
    await wrapper.get('input[name="hours"]').setValue('30')
    await wrapper.get('form').trigger('submit')
    expect(wrapper.emitted('submit')).toBeUndefined()
    expect(wrapper.text()).toContain('Enter hours from 0 to 24')
  })
})
