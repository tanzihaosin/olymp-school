import type { SubjectHeroProps } from '~/widgets/subject-hero'
import type { SeasonBannerProps } from '~/widgets/season-banner'
import type { SubjectBenefitsProps } from '~/widgets/subject-benefits'
import type { StudyProgramProps } from '~/widgets/study-program'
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
    title: typograf('Машинное обучение'),
    description: typograf('Практическое введение в области ML через решение реальных аналитических задач на Python. Идеально для делающих первые шаги в искусственном интеллекте'),
    image: '/images/subject-hero/ml.png',
  },
  seasonBanner: {
    title: typograf('Зимние смены'),
    year: '2027',
    details: ['4–12 января', '8–11 классы'].map(typograf),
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
      name: ['Жогов Андрей', 'Проводов Арсений', 'Байбулатов Амир'].map(typograf),
      role: typograf('методисты'),
      image: '/images/subject-benefits/ml.png',
      background: '/images/subject-benefits/bg.png',
      description: typograf('Методисты отделения являются выпускниками МФТИ, методистами всероссийского проекта Код Будущего, разработчиками в крупнейших IT-компаниях страны, ведут семинары в МФТИ и входят в тренерский штаб сборной Российской Федерации по искусственному интеллекту.'),
    },
  },
  studyProgram: {
    title: typograf('Учебная программа'),
    description: typograf('Это проект программы, которая будет корректироваться под уровень группы.'),
    action: { text: typograf('Зарегистрироваться') },
    prerequisites: {
      title: typograf('Что необходимо знать, чтобы попасть на смену'),
      groups: [
        {
          title: typograf('Математика:'),
          items: [
            'умение решать квадратные уравнения;',
            'владение понятием функции, понимание области определения и области значений для линейных, квадратичных и показательных функций, чтение и построение графиков функций;',
            'умение выполнять основные операции над векторами и вычислять скалярное произведение;',
          ].map(typograf),
        },
        { title: typograf('Программирование:'), items: ['навыки работы с Python: использование переменных, циклов, базовый синтаксис.'].map(typograf) },
      ],
    },
    program: {
      columns: 3,
      slides: [{
        groups: [{
          title: typograf('Machine Learning (9–10 классы)'),
          topics: [
            "Введение в математику: вектора, матрицы, операции над ними, скалярное произведение",
            "Задачи классификации, регрессии, кластеризации, crossentropy на пальцах, kNN, k-means, экспонента и логарифмы. Начало линейной регрессии",
            "Линрег, логрег, SGD, kFold-validation, регуляризация, переобучение, недообучение",
            "Виды loss'a: MSE, MAE, MAPE. Accuracy, precision, recall, ROC AUC — смысл и выбор метрики на практике",
            "Дерево решений, критерии ветвления",
            "Введение в нейросети: Backprop, граф производных, идея нейросетей, матричная запись, нелинейности",
            "Prompt-Engineering: основные принципы составления промптов для достижения наилучшего результата",
            "KMeans, DBSCAN, иерархическая кластеризация",
          ].map(typograf),
        }],
      }],
    },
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
    subjectOptions: [{ value: 'ml', label: typograf('Машинное обучение') }],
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
} satisfies { hero: SubjectHeroProps, seasonBanner: SeasonBannerProps, benefits: SubjectBenefitsProps, studyProgram: StudyProgramProps, sessionFormat: SessionFormatProps, dailySchedule: DailyScheduleProps, price: PriceProps, participationSteps: ParticipationStepsProps, application: SubjectApplicationProps }
