import type { SubjectHeroProps } from '~/widgets/subject-hero'
import type { SummerSessionsBannerProps } from '~/widgets/summer-sessions-banner'
import type { SubjectBenefitsProps } from '~/widgets/subject-benefits'
import type { StudyProgramProps } from '~/widgets/study-program'
import type { DailyScheduleProps } from '~/widgets/daily-schedule'
import type { SubjectApplicationProps } from '~/widgets/subject-application'
import { typograf } from '~/shared/lib/typograf'

export const data = {
  hero: {
    schoolNameAccent: typograf('ОЛИМПИАДНЫЕ'),
    schoolName: typograf('ШКОЛЫ МФТИ'),
    title: typograf('Химия'),
    description: typograf('Систематизируем знания по неорганической и органической химии, разбираем сложные расчётные задачи и экспериментальные задания. Готовим к решению задач уровня муниципального, регионального и заключительного этапов ВсОШ, а также перечневых олимпиад'),
    image: '/images/subject-hero/chemistry.png',
  },
  summerSessionsBanner: {
    title: typograf('Упс, все смены уже раскупили'),
    sessions: [
      { date: typograf('17–29 июня'), grade: typograf('9–10 класс'), status: typograf('мест нет') },
      { date: typograf('16–28 июля'), grade: typograf('9–10 класс'), status: typograf('мест нет') },
      { date: typograf('15–27 августа'), status: typograf('мест нет') },
    ],
    image: '/images/summer-sessions-banner/students.png',
    action: { text: typograf('Зарегистрироваться') },
  },
  benefits: {
    title: ['Хочешь победить?', '— Приходи к нам'].map(typograf),
    items: [
      { title: typograf('Топовая программа'), description: typograf('Мы разработали оптимальную программу подготовки к перечневым олимпиадам по химии'), image: '/images/subject-benefits/1.png', imagePlacement: 'corner' },
      { title: typograf('Сильнейшие преподаватели'), image: '/images/subject-benefits/2.png' },
      { title: typograf('Атмосфера Физтеха'), image: '/images/subject-benefits/3.png' },
    ],
    mentor: {
      name: ['Тихонов', 'Артём Витальевич'].map(typograf),
      role: typograf('методист'),
      image: '/images/subject-benefits/chemistry.png',
      background: '/images/subject-benefits/bg.png',
      achievements: [
        'Заместитель главного тренера сборной Москвы по химии',
        'Заведующий кафедры химии Ассоциации победителей олимпиад',
        'Преподаватель физической и аналитической химии',
      ].map(typograf),
    },
  },
  studyProgram: {
    title: typograf('Учебная программа'),
    description: typograf('Это проект программы, которая будет корректироваться под уровень группы.'),
    action: { text: typograf('Зарегистрироваться') },
    program: {
      columns: 3,
      slides: [{
        groups: [{
          title: typograf('9–10 классы'),
          topics: [
            'Общие закономерности в химии металлов. Комплексные соединения',
            'Приемы решения расчетных задач в неорганической химии',
            'Химия окислительно-восстановительных превращений на примере Cr и Mn',
            'Практикум «Синтез тригидрата триоксалатохромата (III) калия и железного купороса»',
            'Свойства соединений железа и никеля',
            'Методы решения задач-угадаек',
            'Методы предсказания геометрии и структуры молекул',
            'Элементы органической химии — закономерности, аналогии и отличия с неорганической химией',
          ].map(typograf),
        }],
      }],
    },
  },
  dailySchedule: {
    title: typograf('Распорядок учебного дня'),
    description: typograf('В выходные и дни написания олимпиад расписание меняется.'),
    image: '/images/daily-schedule/timeline.png',
    mobileImage: '/images/daily-schedule/timeline_mob.png',
    action: { text: typograf('Зарегистрироваться') },
  },
 application: {
    lastNamePlaceholder: typograf('Фамилия'),
    firstNamePlaceholder: typograf('Имя'),
    emailPlaceholder: typograf('Email'),
    sessionOptions: [
      { value: 'summer-june', label: typograf('Летняя смена'), description: typograf('17–29 июня') },
      { value: 'summer-july', label: typograf('Летняя смена'), description: typograf('16–28 июля') },
      { value: 'summer-august', label: typograf('Летняя смена'), description: typograf('15–27 августа') },
    ],
    subjectOptions: [{ value: 'chemistry', label: typograf('Химия') }],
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
} satisfies { hero: SubjectHeroProps, summerSessionsBanner: SummerSessionsBannerProps, benefits: SubjectBenefitsProps, studyProgram: StudyProgramProps, dailySchedule: DailyScheduleProps, application: SubjectApplicationProps }
