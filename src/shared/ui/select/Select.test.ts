import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Select from './Select.vue'

describe('Select', () => {
  it('opens the options and preserves the selected value type', async () => {
    const wrapper = await mountSuspended(Select, {
      attrs: { id: 'program' },
      props: { label: 'Программа', placeholder: 'Выберите', options: [{ value: 'one', label: 'Первая', description: 'Даты смены' }, { value: 2, label: 'Вторая' }] },
    })
    expect(wrapper.get('label').attributes('for')).toBe('program')
    await wrapper.get('button').trigger('click')
    expect(wrapper.findAll('li')).toHaveLength(2)
    expect(wrapper.get('ul').text()).toContain('Даты смены')
    await wrapper.findAll('li button')[1]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([2])
    expect(wrapper.find('ul').exists()).toBe(false)
  })
})
