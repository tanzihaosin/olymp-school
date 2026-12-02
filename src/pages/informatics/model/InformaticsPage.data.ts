import type { SubjectHeroProps } from '~/widgets/subject-hero'
import type { SeasonBannerProps } from '~/widgets/season-banner'
import type { SubjectBenefitsProps } from '~/widgets/subject-benefits'
import type { StudyProgramProps } from '~/widgets/study-program'
import type { ProfiProgramProps } from '~/widgets/profi-program'
import type { SessionFormatProps } from '~/widgets/session-format'
import type { DailyScheduleProps } from '~/widgets/daily-schedule'
import type { PriceProps } from '~/widgets/price'
import type { ParticipationStepsProps } from '~/widgets/participation-steps'
import type { SubjectApplicationProps } from '~/widgets/subject-application'
import { typograf } from '~/shared/lib/typograf'

export const data = {
  hero: {
    schoolNameAccent: typograf('ОЛИМПИАДНЫЕ'),
    schoolName: typograf('ШКОЛЫ МФТИ'),
    title: typograf('Информатика'),
    description: typograf('Погружение в олимпиадное программирование. Упор на алгоритмы, структуры данных и тактику решения задач, соответствующих уровню от регионального до заключительного этапа ВсОШ и Открытой олимпиады школьников'),
    image: '/images/subject-hero/informatics.png',
  },
  seasonBanner: {
    title: typograf('Зимние смены'),
    year: '2027',
    details: ['4–12 января', '9–11 классы'].map(typograf),
    action: { text: typograf('Подать заявку') },
    photos: ['/images/winter-session/photo-1.jpg', '/images/winter-session/photo-3.jpg', '/images/winter-session/photo-2.jpg'],
    decoration: '/images/winter-session/maple-leaf.png',
  },
  benefits: {
    title: ['Хочешь победить?', '— Приходи к нам'].map(typograf),
    items: [
      { title: typograf('Топовая программа'), description: typograf('Мы разработали оптимальную программу подготовки к перечневым олимпиадам по информатике'), image: '/images/subject-benefits/1.png', imagePlacement: 'corner' },
      { title: typograf('Сильнейшие преподаватели'), image: '/images/subject-benefits/2.png' },
      { title: typograf('Атмосфера Физтеха'), image: '/images/subject-benefits/3.png' },
    ],
    mentor: {
      name: ['Кондаков', 'Семён Васильевич'].map(typograf),
      role: typograf('методист'),
      image: '/images/subject-benefits/Inf1.png',
      background: '/images/subject-benefits/bg.png',
      achievements: [
        'Студент ШАДа, магистратура «Современные компьютерные науки»',
        'Главный методист секции олимпиадного программирования в предуниверситарии МИФИ',
        'Тренер сборной команды ЦПМ на IMMC',
        'Преподаватель алгоритмов и программирования на C++ на ФКН ВШЭ (для ПМИ, ПИ, КНАД и ПАД)',
        'Лектор предмета «Алгоритмический инструментарий» на магистратуре «Инженерия данных», ФКН',
        'Старший преподаватель на 7 интенсивах по олимпиадному программированию от ВШЭ ФКН в Иннополисе, Санкт-Петербурге, Тюмени, Уфе, Оренбурге, Набережных Челнах, Ставрополе',
      ].map(typograf),
    },
  },
  studyProgram: {
    title: typograf('Учебная программа'),
    description: typograf('Это проект программы, которая будет корректироваться под уровень группы.'),
    program: {
      slides: [{
        groups: [{
          title: typograf('9–11 классы'),
          topics: ['Задача о рюкзаке. Динамика на подпоследовательностях', 'ТЧ, Хеширование', 'Префсуммы, sparse table', 'ДО', 'СНМ, Миност'].map(typograf),
        }],
      }],
    },
  },
  profiProgram: {
    title: typograf('Программа ПРОФИ'),
    paragraphs: [
      'Если ты обладатель диплома призёра или победителя заключительного или регионального этапов ВсОШ и РСОШ I и II уровня — приглашаем в группы «ПРОФИ».',
      'Решение задач высочайшей сложности для подготовки к заключительным этапам. Преподают здесь наставники-методисты — сами победители олимпиад, которые знают все тонкости финальной подготовки.',
      'Это проект программы, которая будет корректироваться под уровень группы.',
    ].map(typograf),
    notice: {
      text: typograf('Для подтверждения необходимо загрузить диплом'),
      image: '/images/profi-program/lamp.png',
      action: { text: typograf('В личный кабинет'), link: 'https://edu.mipt.ru/member/' },
    },
    program: { slides: [{ groups: [{ title: typograf('Все классы'), topics: ['Динамика на подотрезках. На подмножествах', 'Ахо-Корасик', 'Алгоритм МО', '2D-ДО, ДД, Merge-Tree', 'LCA, LA. 2-SAT'].map(typograf) }] }] },
    action: { text: typograf('Зарегистрироваться') },
  },
  sessionFormat: {
    title: typograf('Как проходят?'),
    duration: typograf('9'),
    durationLabel: typograf('дней'),
    format: typograf('ОЧНО'),
    description: typograf('На кампусе МФТИ — интенсивная подготовка и максимальное погружение в студенческую атмосферу Физтеха'),
    features: ['Ключевые олимпиадные темы', 'Дорешки', '2 тренировочные олимпиады', 'Комфортное общежитие', '5-разовое питание', 'Безопасность', 'Спортивные мероприятия', 'Развлекательные мероприятия'].map(typograf),
    images: Array.from({ length: 9 }, (_, index) => `/images/session-format/${index + 1}.png`),
  },
  dailySchedule: {
    title: typograf('Распорядок учебного дня'),
    description: typograf('В короткие учебные дни и дни написания олимпиад расписание меняется.'),
    image: '/images/daily-schedule/timeline.png',
    mobileImage: '/images/daily-schedule/timeline_mob.png',
    action: { text: typograf('Зарегистрироваться') },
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
    action: { text: typograf('Зарегистрироваться') },
  },
  participationSteps: {
    title: typograf('Как стать участником'),
    steps: [
      { title: typograf('Зарегистрироваться'), image: '/images/participation-steps/Group.png', variant: 'first' },
      { title: typograf('Заполнить анкету в личном кабинете'), image: '/images/participation-steps/Group-3.png', variant: 'second' },
      { title: typograf('Оплатить обучение'), image: '/images/participation-steps/Group-7508.png', variant: 'third' },
      { title: typograf('Собрать документы для участия в смене'), description: typograf('паспорт (или свидетельство о рождении), медицинская справка 079/у, справка об эпидемиологическом окружении (срок действия справки составляет 3 дня), полис ОМС и согласие родителей'), image: '/images/participation-steps/Group-2.png', variant: 'fourth' },
      { title: typograf('Начать обучение на смене'), image: '/images/participation-steps/Group-6.png', variant: 'fifth' },
    ],
    action: { text: typograf('Зарегистрироваться') },
  },
  application: {
    lastNamePlaceholder: typograf('Фамилия'),
    firstNamePlaceholder: typograf('Имя'),
    emailPlaceholder: typograf('Email'),
    sessionOptions: [{ value: 'winter-2027', label: typograf('Зимняя Олимпиадная школа МФТИ 2027'), description: typograf('4 января–12 января') }],
    subjectOptions: [{ value: 'informatics', label: typograf('Информатика') }],
    gradeOptions: [7, 8, 9, 10, 11].map(grade => ({ value: String(grade), label: typograf(`${grade} класс`) })),
    gradePlaceholder: typograf('Укажите класс, в котором вы обучаетесь'),
    consentPrefix: typograf('Я даю'),
    consentLink: typograf('согласие на обработку моих персональных данных'),
    privacyUrl: '/files/Политика обработки персональных данных МФТИ.pdf',
    submitText: typograf('Отправить'),
    requiredMessage: typograf('Это обязательное поле'),
    emailError: typograf('Введите корректный адрес почты'),
    consentError: typograf('Необходимо ваше согласие'),
    unavailableMessage: typograf('Отправка заявки пока недоступна.'),
  },
} satisfies { hero: SubjectHeroProps, seasonBanner: SeasonBannerProps, benefits: SubjectBenefitsProps, studyProgram: StudyProgramProps, profiProgram: ProfiProgramProps, sessionFormat: SessionFormatProps, dailySchedule: DailyScheduleProps, price: PriceProps, participationSteps: ParticipationStepsProps, application: SubjectApplicationProps }
