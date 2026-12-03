import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import FileInput from './FileInput.vue'

describe('FileInput', () => {
  it('передаёт выбранный файл и очищает поле', async () => {
    const wrapper = await mountSuspended(FileInput, { props: { label: 'Прикрепить', removeText: 'Удалить', accept: '.pdf' } })
    const input = wrapper.get('input[type="file"]')
    const file = new File(['pdf'], 'document.pdf', { type: 'application/pdf' })
    Object.defineProperty(input.element, 'files', { configurable: true, value: [file] })
    await input.trigger('change')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([file])

    await wrapper.setProps({ modelValue: file })
    expect(wrapper.text()).toContain('document.pdf')
    await wrapper.findAll('button')[1]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null])
    expect((input.element as HTMLInputElement).value).toBe('')
  })
})
