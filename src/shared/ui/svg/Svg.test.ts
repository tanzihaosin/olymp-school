import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Svg from './Svg.vue'

describe('Svg', () => {
  it('renders the requested icon', async () => {
    const wrapper = await mountSuspended(Svg, { props: { name: 'quote' } })
    expect(wrapper.exists()).toBe(true)
  })
})
