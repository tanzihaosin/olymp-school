import type { HeroSectionProps } from '~/widgets/home/hero-section'

export const data = {
  marquee: ['Идет регистрация', 'Ближайшие смены'],
  hero: {
    title: 'Олимпиадные',
    subtitle: 'школы МФТИ',
    season: 'Зимняя смена стартует с 4 января',
    description: 'Готовим победителей и призёров всероссийских школьных олимпиад с 2013 года',
    action: { text: 'Выбрать направление', link: '/#direction' },
    benefits: ['Поступи в топ вуз', 'Победи в олимпиаде', 'Найди единомышленников'],
  } satisfies HeroSectionProps,
}
