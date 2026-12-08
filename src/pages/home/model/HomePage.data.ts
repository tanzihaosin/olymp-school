import type { HeroSectionProps } from '~/widgets/home/hero-section'
import type { StoriesProps } from '~/widgets/home/stories'
import type { PersonQuoteProps } from '~/widgets/person-quote'
import type { AboutSchoolProps } from '~/widgets/home/about-school'
import type { SchoolStatisticsProps } from '~/widgets/home/school-statistics'
import type { AtmosphereProps } from '~/widgets/home/atmosphere'
import type { DirectionsProps } from '~/widgets/home/directions'
import type { SessionDatesProps } from '~/widgets/home/session-dates'
import type { SessionFormatProps } from '~/widgets/session-format'
import type { PriceProps } from '~/widgets/price'
import { typograf } from '~/shared/lib/typograf'

export const data = {
  seo: {
    title: typograf('Олимпиадные школы МФТИ — подготовка к олимпиадам'),
    description: typograf('Олимпиадные школы МФТИ — подготовка школьников к олимпиадам по математике, физике и информатике. Очные смены на кампусе МФТИ с 2013 года.'),
  },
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
    variant: 'founder',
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
  expertQuote: {
    variant: 'expert',
    name: typograf('Назар Хангельдыевич Агаханов'),
    description: typograf('Эксперт Олимпиадных школ МФТИ. Заместитель председателя центральной предметно-методической комиссии ВсОШ по математике, многолетний главный тренер сборной России по математике. Доцент кафедры высшей математики МФТИ, кандидат физико-математических наук, доктор педагогических наук'),
    image: '/images/nazar.png',
    quote: typograf('Интерес к олимпиадным задачам сохраняется, потому что в их решении всегда есть место творчеству. Здесь мало знать стандартные приёмы. Нужно самому найти путь к решению — и именно в этом проявляются твои способности'),
  },
  atmosphere: {
    title: typograf('Атмосфера Физтеха'),
    ring: '/images/atmosphere/ring.png',
    rows: [
      { image: '/images/atmosphere/campus.png', items: ['Обучение на кампусе МФТИ', 'Инфраструктура одного из лучших технических вузов страны', 'Действующие олимпиадные тренеры'].map(typograf) },
      { image: '/images/atmosphere/students.png', items: ['Комфортное проживание в гостевом общежитии на кампусе', '5-разовое питание', 'Безопасность'].map(typograf) },
    ],
  },
  directions: {
    title: typograf('Предметы и направления'),
    description: typograf('Наш фокус — результат. Мы работаем с преподавателями, чьи ученики получают дипломы всероссийских олимпиад.'),
    olympiads: {
      main: typograf('ВсОШ'), group: typograf('РСОШ'),
      groupItems: ['МОШ', 'Физтех', 'Технокубок'].map(typograf),
      other: ['олимпиада им. Леонарда Эйлера', 'олимпиада им. М. Келдыша', 'олимпиада им. Дж. Кл. Максвелла'].map(typograf),
    },
    profi: {
      paragraphs: [
        '* «ПРОФИ» — это группа для победителей и призёров регионального и заключительного этапов ВсОШ и перечневых олимпиад. Акцент делается на решении задач высокой сложности для точечной подготовки к заключительному этапу.',
        '🚀 Для победителей и призёров заключительного этапа ВсОШ предусмотрена отдельная группа Профи+ при условии набора.',
      ].map(typograf),
      image: '/images/directions/profi.png',
    },
    backgroundImage: '/images/directions/background.png',
    actionText: typograf('Подробнее'),
    items: [
      { title: typograf('Информатика'), levels: ['Основной', 'Профи'].map(typograf), description: typograf('Погружение в олимпиадное программирование. Упор на алгоритмы, структуры данных и тактику решения задач, соответствующих уровню от регионального до заключительного этапа ВсОШ и Открытой олимпиады школьников'), link: '/informatics', person: { name: typograf('Кондаков С. В.'), role: typograf('методист'), image: '/images/directions/informatics.png' } },
      { title: typograf('Информационная безопасность'), levels: ['Основной'].map(typograf), description: typograf('Практический курс, который знакомит с основами защиты информации в современном цифровом мире. Изучаем принципы криптографии, сетевую безопасность, работу в Linux и анализ уязвимостей. Отдельное внимание уделяется проектной деятельности — подготовке собственных исследований для участия в олимпиадах и конкурсах.'), link: '/cybersecurity', person: { name: typograf('Подлесных Д. А.'), role: typograf('методист'), image: '/images/directions/cybersecurity.png' } },
      { title: typograf('Физика'), levels: ['Основной', 'Профи'].map(typograf), description: typograf('Программа для углубленной олимпиадной подготовки. Разбираем олимпиадные приемы и учимся решать задачи уровня муниципального и регионального этапа ВсОШ'), link: '/physics', person: { name: typograf('Колдунов Л. М.'), role: typograf('методист'), image: '/images/directions/physics.png' } },
      { title: typograf('Математика'), levels: ['Основной', 'Профи'].map(typograf), description: typograf('Учим видеть нестандартные подходы и осваивать методы решения задач, выходящих за рамки школьной программы, с акцентом на задания регионального этапа ВсОШ и перечневых олимпиад'), link: '/math', person: { name: typograf('Дениско В. В.'), role: typograf('методист'), image: '/images/directions/math.png' } },
    ],
  },
  sessionDates: {
    title: typograf('Даты зимних смен'),
    date: typograf('4–12 января'),
    location: typograf('очно, кампус МФТИ'),
    noticeTitle: typograf('Пропуск школьных занятий'),
    paragraphs: [
      'Не переживайте из-за пропуска первых учебных дней в школе. Мы поможем подтвердить ваше участие в смене.',
      'Все участники зимней смены пройдут обучение по дополнительной общеобразовательной программе. По завершении программы в личном кабинете участника будет доступен сертификат о прохождении обучения. При необходимости мы можем предоставить справку об участии в программе.',
    ].map(typograf),
  },
  sessionFormat: {
    title: typograf('Как проходят?'),
    duration: typograf('9'),
    durationLabel: typograf('дней'),
    format: typograf('очно'),
    description: typograf('На кампусе МФТИ — интенсивная подготовка и максимальное погружение в студенческую атмосферу Физтеха'),
    features: ['Ключевые олимпиадные темы', 'Дорешки', '2 тренировочные олимпиады', 'Комфортное общежитие', '5-разовое питание', 'Безопасность', 'Спортивные мероприятия', 'Развлекательные мероприятия'].map(typograf),
    images: Array.from({ length: 9 }, (_, index) => '/images/session-format/' + (index + 1) + '.png'),
    action: { text: typograf('Выбрать направление'), link: '/#direction' },
  },
  price: {
    title: typograf('Стоимость'),
    amount: typograf('138 000 ₽'),
    included: [
      { text: typograf('Образовательная программа') },
      { text: typograf('5-разовое питание'), highlighted: true },
      { text: typograf('Проживание в общежитии на кампусе МФТИ'), highlighted: true },
      { text: typograf('Мерч') },
      { text: typograf('Вечерние мероприятия'), highlighted: true },
      { text: typograf('Сертификат') },
    ],
    description: typograf('Мы ценим каждого участника и хотим сделать обучение доступным. У нас действуют различные скидки, которые можно комбинировать.'),
    benefits: [
      { icon: 'price-olympiad', title: typograf('я олимпиадник'), discount: typograf('от 10 до 30%'), description: typograf('Победитель или призёр профильной олимпиады') },
      { icon: 'price-returning', title: typograf('я вернулся'), discount: typograf('от 5 до 20%'), description: typograf('Участники Олимпиадных школ, которые приезжают в третий и более раз') },
      { icon: 'price-family', title: typograf('нас много'), discount: typograf('от 10 до 30%'), description: typograf('Дети из многодетных семей') },
      { icon: 'price-school', title: typograf('учусь в ЗФТШ'), discount: typograf('10%'), description: typograf('Учащиеся в ЗФТШ МФТИ') },
    ],
    action: { text: typograf('Выбрать направление'), link: '/#direction' },
  },
} satisfies {
  seo: { title: string, description: string }
  marquee: string[]
  hero: HeroSectionProps
  stories: StoriesProps
  founderQuote: PersonQuoteProps
  aboutSchool: AboutSchoolProps
  schoolStatistics: SchoolStatisticsProps
  expertQuote: PersonQuoteProps
  atmosphere: AtmosphereProps
  directions: DirectionsProps
  sessionDates: SessionDatesProps
  sessionFormat: SessionFormatProps
  price: PriceProps
}
