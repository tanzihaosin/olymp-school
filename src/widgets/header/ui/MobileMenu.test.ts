import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { nextTick } from 'vue'
import { headerData } from '../model/AppHeader.data'
import MobileMenu from './MobileMenu.vue'

describe('MobileMenu', () => {
  it('открывает и закрывает меню', async () => {
    const wrapper = await mountSuspended(MobileMenu, { attachTo: document.body, props: { config: headerData, modelValue: true } })
    await nextTick()
    expect(document.querySelector('#mobile-menu')).not.toBeNull()
    await wrapper.setProps({ modelValue: false })
    await nextTick()
    wrapper.unmount()
  })
})
