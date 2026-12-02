import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ContactForm from './ContactForm.vue'

describe('ContactForm', () => {
  it('uses custom labels and validation messages', async () => {
    const wrapper = await mountSuspended(ContactForm, { props: { title: 'Напишите нам', submit: 'Отправить', required: 'Заполните поле' } })
    expect(wrapper.text()).toContain('Напишите нам')
    expect(wrapper.get('button[type="submit"]').text()).toBe('Отправить')
    await wrapper.get('form').trigger('submit')
    expect(wrapper.text()).toContain('Заполните поле')
  })
})
