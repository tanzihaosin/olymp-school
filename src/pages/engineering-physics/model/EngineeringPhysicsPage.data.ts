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
    title: typograf('Инженерная физика'),
    description: typograf('Курс через решение задач и выполнение практических работ знакомит с техническими приложениями физики: аэрогидродинамикой, физико-химической кинетикой, радиолокацией и электродинамикой. Темы курса будут полезны для участия в различных инженерных олимпиадах, в том числе, «Физтех.Инженер».'),
    image: '/images/subject-hero/engineering-physics.png',
  },
  summerSessionsBanner: {
    title: typograf('Упс, все смены уже раскупили'),
    sessions: [
      { date: typograf('15–27 августа'), grade: typograf('9–10 класс'), status: typograf('мест нет') },
    ],
    image: '/images/summer-sessions-banner/students.png',
    action: { text: typograf('Зарегистрироваться') },
  },
  benefits: {
    title: ['Хочешь победить?', '— Приходи к нам'].map(typograf),
    items: [
      { title: typograf('Топовая программа'), description: typograf('Мы разработали оптимальную программу подготовки к перечневым инженерным олимпиадам и олимпиадам по физике'), image: '/images/subject-benefits/1.png', imagePlacement: 'corner' },
      { title: typograf('Сильнейшие преподаватели'), image: '/images/subject-benefits/2.png' },
      { title: typograf('Атмосфера Физтеха'), image: '/images/subject-benefits/3.png' },
    ],
    mentor: {
      name: ['Кулешов', 'Павел Сергеевич'].map(typograf),
      role: typograf('методист'),
      image: '/images/subject-benefits/engineering-physics.png',
      background: '/images/subject-benefits/bg.png',
      achievements: [
        'Кандидат физико-математических наук',
        'Старший научный сотрудник Центрального института авиационного моторостроения имени П. И. Баранова',
        'Более 10 лет преподавания в МФТИ и физматклассах аэрокосмического направления',
        'Составитель задач олимпиады «Физтех.Инженер»',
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
            'Входное тестирование и олимпиада/зачет',
            'Лекции по технической физике',
            'Разделы физики: аэрогидродинамика, физическая химия, кинетика, колебания и волны, цепи переменного тока',
            'Приложения: винтовой движитель, кавитация, лазерная абляция, супергидрофобность, радиолокация, трехфазный электродвигатель',
            'Семинарские занятия/решение задач: олимпиада «Физтех.Инженер» и классическая олимпиада Физтех по физике',
            'Практические занятия на компьютере по физической химии, кинетике, по распределениям наночастиц при лазерной фрагментации',
            'Лабораторные работы (сила Магнуса, капиллярные волны, бесколлекторные двигатели для БПЛА)',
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
    sessionOptions: [{ value: 'summer-august', label: typograf('Летняя смена'), description: typograf('15–27 августа') }],
    subjectOptions: [{ value: 'engineering-physics', label: typograf('Инженерная физика') }],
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
