import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Faq from './Faq.vue'

describe('Faq', () => {
  it('uses shared FAQ data by default', async () => {
    const wrapper = await mountSuspended(Faq)
    expect(wrapper.text()).toContain('Общая информация')
    expect(wrapper.text().replace(/\s/g, ' ')).toContain('Как принять участие?')
  })

  it('renders provided categories and switches to a new valid category', async () => {
    const wrapper = await mountSuspended(Faq, {
      props: { title: 'Вопросы', categories: [{ value: 'first', label: 'Первая', items: [{ question: 'Первый вопрос', answer: 'Ответ' }] }] },
    })
    expect(wrapper.text()).toContain('Первый вопрос')
    expect(wrapper.text()).not.toContain('Общая информация')
    await wrapper.setProps({ categories: [{ value: 'second', label: 'Вторая', items: [{ question: 'Другой вопрос', answer: 'Ответ' }] }] })
    expect(wrapper.text()).toContain('Другой вопрос')
  })

  it('shows a single category without tabs and keeps answers closed initially', async () => {
    const wrapper = await mountSuspended(Faq, {
      props: { categories: [{ value: 'grants', label: 'Гранты', items: [{ question: 'Условия?', answer: 'Ответ' }] }] },
    })
    expect(wrapper.text()).not.toContain('Гранты')
    expect(wrapper.get('li div.grid').attributes('inert')).toBeDefined()
    await wrapper.get('li button').trigger('click')
    expect(wrapper.get('li div.grid').attributes('inert')).toBeUndefined()
  })
})
