import { typograf } from '~/shared/lib/typograf'
import type { FounderQuoteProps } from '~/widgets/home/founder-quote'
import type { HeroSectionProps } from '~/widgets/home/hero-section'

export const data = {
  marquee: ['Идет регистрация', 'Ближайшие смены'].map(typograf),
  hero: {
    title: typograf('Олимпиадные'),
    subtitle: typograf('школы МФТИ'),
    season: typograf('Зимняя смена стартует с 4 января'),
    description: typograf(
      'Готовим победителей и призёров всероссийских школьных олимпиад с 2013 года',
    ),
    action: { text: typograf('Выбрать направление'), link: '/#direction' },
    benefits: ['Поступи в топ вуз', 'Победи в олимпиаде', 'Найди единомышленников'].map(typograf),
  } satisfies HeroSectionProps,
  founderQuote: {
    quote: typograf(
      '«Мы создаём уникальное пространство для развития творческого потенциала и научного мышления у школьников, помогаем им готовиться к успешному участию в олимпиадах и вдохновляем на будущие достижения»',
    ),
    name: typograf('Алексей Викторович Малеев'),
    description: typograf(
      'Основатель Олимпиадных школ МФТИ, заместитель председателя центральной предметно-методической комиссии ВсОШ по информатике и руководитель тренерского штаба сборной России на международной олимпиаде по информатике',
    ),
    image: 'images/founder.png',
  } satisfies FounderQuoteProps,
  stories: {
    items: [
      {
        title: typograf('Набор на зимнюю смену 2027'),
        image: 'images/stories/preview-1.png',
        frames: [{ image: 'images/stories/story-1.png' }],
      },
      {
        title: typograf('Что будет на смене?'),
        image: 'images/stories/preview-3.png',
        frames: ['3.1', '3.2', '3.3'].map((id) => ({
          image: `images/stories/story-${id}.png`,
          link: '/#direction',
          linkText: typograf('Выбирай свою смену!'),
        })),
      },
      {
        title: typograf('Наши методисты'),
        image: 'images/stories/preview-4.png',
        frames: [{ image: 'images/stories/story-4.png' }],
      },
      {
        title: typograf('Что такое профи?'),
        image: 'images/stories/preview-5.png',
        frames: [{ image: 'images/stories/story-5.png' }],
      },
      {
        title: typograf('Наш телеграм-канал'),
        image: 'images/stories/preview-8.png',
        frames: [
          {
            image: 'images/stories/story-8.png',
            link: 'https://t.me/miptschool',
            linkText: typograf('Перейти в Telegram'),
          },
        ],
      },
    ],
  },
}
