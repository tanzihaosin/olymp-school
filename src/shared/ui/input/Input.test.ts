import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Input from './Input.vue'

describe('Input', () => {
  it('связывает подпись и подсказку с полем и сообщает об изменениях', async () => {
    const wrapper = await mountSuspended(Input, { attrs: { id: 'email' }, props: { label: 'Почта', hint: 'Рабочий адрес', type: 'email' } })
    const input = wrapper.get('input')
    expect(wrapper.get('label').attributes('for')).toBe('email')
    await input.setValue('anna@example.com')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['anna@example.com'])
    await wrapper.setProps({ error: 'Введите адрес' })
    expect(wrapper.get('#email-error').text()).toBe('Введите адрес')
  })
})
