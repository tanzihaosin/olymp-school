import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SubjectApplication from './SubjectApplication.vue'

describe('SubjectApplication', () => {
  it('validates required fields before submitting', async () => {
    const wrapper = await mountSuspended(SubjectApplication, {
      props: {
        modelValue: true,
        lastNamePlaceholder: 'Фамилия', firstNamePlaceholder: 'Имя', emailPlaceholder: 'Email',
        sessionOptions: [{ value: 'winter', label: 'Зимняя смена' }],
        subjectOptions: [{ value: 'informatics', label: 'Информатика' }],
        gradeOptions: [{ value: '9', label: '9 класс' }], gradePlaceholder: 'Выберите класс',
        consentPrefix: 'Я даю', consentLink: 'согласие', privacyUrl: '/privacy', submitText: 'Отправить',
        requiredMessage: 'Обязательное поле', emailError: 'Некорректный email', consentError: 'Нужно согласие', unavailableMessage: 'Недоступно',
      },
    })
    const form = document.body.querySelector('form')!
    expect(form.textContent).not.toContain('Обязательное поле')
    form.querySelector<HTMLInputElement>('input[name="lastName"]')!.dispatchEvent(new Event('blur'))
    await nextTick()
    expect(form.textContent).toContain('Обязательное поле')
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    await nextTick()
    expect(form.textContent).toContain('Обязательное поле')
    expect(form.textContent).toContain('Нужно согласие')
    expect(form.textContent).not.toContain('Недоступно')
    wrapper.unmount()
  })
})
