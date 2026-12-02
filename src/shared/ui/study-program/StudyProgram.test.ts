import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { nextTick, ref } from 'vue'
import StudyProgram from './StudyProgram.vue'

const navigation = vi.hoisted(() => ({ previous: vi.fn(), next: vi.fn() }))

mockNuxtImport('useSwiper', () => () => ({
  instance: ref({ params: { loop: false } }),
  prev: navigation.previous,
  next: navigation.next,
  to: vi.fn(),
}))

const slides = [
  { groups: [{ title: '8 класс', topics: ['Кинематика', 'Статика'] }] },
  { groups: [{ title: '9 класс', topics: ['Электричество'] }] },
]

beforeEach(() => vi.clearAllMocks())

describe('StudyProgram', () => {
  it('renders all groups without navigation in static mode', async () => {
    const wrapper = await mountSuspended(StudyProgram, { props: { slides: [{ groups: [...slides[0]!.groups, ...slides[1]!.groups] }] } })
    expect(wrapper.text()).toContain('Кинематика')
    expect(wrapper.text()).toContain('Электричество')
    expect(wrapper.findAll('button')).toHaveLength(0)
  })

  it('uses slider navigation for multiple slides', async () => {
    const wrapper = await mountSuspended(StudyProgram, { props: { slides, slider: true, columns: 3 } })
    await nextTick()
    expect(wrapper.findAll('swiper-slide')).toHaveLength(2)
    await wrapper.findAll('button')[1]!.trigger('click')
    expect(navigation.next).toHaveBeenCalledOnce()
  })
})
