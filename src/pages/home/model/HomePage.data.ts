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
  stories: {
    items: [
      { title: 'Набор на зимнюю смену 2027', image: 'images/stories/preview-1.png', frames: [{ image: 'images/stories/story-1.png' }] },
      { title: 'Что будет на смене?', image: 'images/stories/preview-3.png', frames: ['3.1', '3.2', '3.3'].map(id => ({ image: `images/stories/story-${id}.png`, link: '/#direction', linkText: 'Выбирай свою смену!' })) },
      { title: 'Наши методисты', image: 'images/stories/preview-4.png', frames: [{ image: 'images/stories/story-4.png' }] },
      { title: 'Что такое профи?', image: 'images/stories/preview-5.png', frames: [{ image: 'images/stories/story-5.png' }] },
      { title: 'Наш телеграм-канал', image: 'images/stories/preview-8.png', frames: [{ image: 'images/stories/story-8.png', link: 'https://t.me/miptschool', linkText: 'Перейти в Telegram' }] },
    ],
  },
}
