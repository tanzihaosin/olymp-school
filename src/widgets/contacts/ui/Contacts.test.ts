import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Contacts from './Contacts.vue'

describe('Contacts', () => {
  it('uses shared defaults and accepts individual contact details', async () => {
    const wrapper = await mountSuspended(Contacts, {
      props: { title: 'Наши контакты', email: { text: 'test@example.com', link: 'mailto:test@example.com' } },
      global: { stubs: { ContactsMap: true } },
    })
    expect(wrapper.text()).toContain('Наши контакты')
    expect(wrapper.text()).toContain('test@example.com')
    expect(wrapper.text()).toContain('+7')
  })
})
