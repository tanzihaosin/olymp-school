import type { HeroSectionProps } from '~/widgets/home/hero-section'
import type { StoriesProps } from '~/widgets/home/stories'
import type { FounderQuoteProps } from '~/widgets/home/founder-quote'
import type { AboutSchoolProps } from '~/widgets/home/about-school'
import type { SchoolStatisticsProps } from '~/widgets/home/school-statistics'
import type { AtmosphereProps } from '~/widgets/home/atmosphere'
import { typograf } from '~/shared/lib/typograf'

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
  },
  stories: {
    items: [
      {
        title: typograf('Набор на зимнюю смену 2027'),
        image: '/images/stories/preview-1.png',
        frames: [{ image: '/images/stories/story-1.png' }],
      },
      {
        title: typograf('Что будет на смене?'),
        image: '/images/stories/preview-3.png',
        frames: ['3.1', '3.2', '3.3'].map((id) => ({
          image: `/images/stories/story-${id}.png`,
          link: '/#direction',
          linkText: typograf('Выбирай свою смену!'),
        })),
      },
      {
        title: typograf('Наши методисты'),
        image: '/images/stories/preview-4.png',
        frames: [{ image: '/images/stories/story-4.png' }],
      },
      {
        title: typograf('Что такое профи?'),
        image: '/images/stories/preview-5.png',
        frames: [{ image: '/images/stories/story-5.png' }],
      },
      {
        title: typograf('Наш телеграм-канал'),
        image: '/images/stories/preview-8.png',
        frames: [
          {
            image: '/images/stories/story-8.png',
            link: 'https://t.me/miptschool',
            linkText: typograf('Перейти в Telegram'),
          },
        ],
      },
    ],
  },
  founderQuote: {
    quote: typograf(
      '«Мы создаём уникальное пространство для развития творческого потенциала и научного мышления у школьников, помогаем им готовиться к успешному участию в олимпиадах и вдохновляем на будущие достижения»',
    ),
    name: typograf('Алексей Викторович Малеев'),
    description: typograf(
      'Основатель Олимпиадных школ МФТИ, заместитель председателя центральной предметно-методической комиссии ВсОШ по информатике и руководитель тренерского штаба сборной России на международной олимпиаде по информатике',
    ),
    image: '/images/founder.png',
  },
  aboutSchool: {
    title: typograf('мы — первые'),
    lead: typograf('Олимпиадные школы МФТИ'),
    description: typograf('— первый и крупнейший в России, единственный официальный университетский лагерь МФТИ для школьников 7–10 классов, увлечённых изучением точных и естественных наук.'),
    universityDescription: typograf('Московский физико-технический институт (МФТИ) является ведущим техническим университетом России, входит в престижные рейтинги лучших университетов мира.'),
    image: '/images/about/campus.png',
  },
  schoolStatistics: {
    items: [
      { value: typograf('20 000+'), description: typograf('участников с 2013 года') },
      { value: typograf('191'), description: typograf('участников Олимпиадных школ стали победителями и призёрами заключительного этапа ВсОШ в 2026 году') },
      { value: typograf('249'), description: typograf('наших учеников стали первокурсниками Физтеха в 2026 году') },
    ],
    regions: { value: typograf('78'), description: typograf('регионов РФ, а также Беларусь и Казахстан объединились в летнем сезоне 2026') },
    illustration: '/images/about/students.png',
    illustrationDescription: typograf('Каждый пятый участник Олимпиадных школ МФТИ 2026 года стал победителем или призёром заключительного этапа ВсОШ'),
  },
  atmosphere: {
    title: typograf('Атмосфера Физтеха'),
    ring: '/images/atmosphere/ring.png',
    rows: [
      { image: '/images/atmosphere/campus.png', items: ['Обучение на кампусе МФТИ', 'Инфраструктура одного из лучших технических вузов страны', 'Действующие олимпиадные тренеры'].map(typograf) },
      { image: '/images/atmosphere/students.png', items: ['Комфортное проживание в гостевом общежитии на кампусе', '5-разовое питание', 'Безопасность'].map(typograf) },
    ],
  },
} satisfies {
  marquee: string[]
  hero: HeroSectionProps
  stories: StoriesProps
  founderQuote: FounderQuoteProps
  aboutSchool: AboutSchoolProps
  schoolStatistics: SchoolStatisticsProps
  atmosphere: AtmosphereProps
}
