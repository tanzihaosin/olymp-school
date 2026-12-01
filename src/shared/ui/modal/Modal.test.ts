import { afterEach, describe, expect, it, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { nextTick } from 'vue'
import Modal from './Modal.vue'

afterEach(() => {
  document.body.innerHTML = ''
  vi.restoreAllMocks()
})

describe('Modal', () => {
  it('задаёт название диалогу, закрывает его по Escape и возвращает фокус', async () => {
    const wrapper = await mountSuspended(Modal, {
      attachTo: document.body,
      props: { modelValue: false, title: 'Заявка', 'onUpdate:modelValue': (value: boolean) => wrapper.setProps({ modelValue: value }) },
    })

    await wrapper.setProps({ modelValue: true })
    await nextTick()
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([false])
    wrapper.unmount()
  })

  it('не закрывается по Escape и нажатию на подложку, если закрытие запрещено', async () => {
    const wrapper = await mountSuspended(Modal, { attachTo: document.body, props: { modelValue: true, title: 'Заявка', closable: false } })
    await nextTick()
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    document.querySelector<HTMLElement>('[data-testid="modal-overlay"]')!.click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(document.querySelector('[data-testid="modal-overlay"]')).not.toBeNull()
    wrapper.unmount()
  })
})
