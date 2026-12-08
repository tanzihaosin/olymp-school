import type { SubjectHeroProps } from '~/widgets/subject-hero'
import type { SeasonBannerProps } from '~/widgets/season-banner'
import type { SubjectBenefitsProps } from '~/widgets/subject-benefits'
import type { SubjectTeachersProps } from '~/widgets/subject-teachers'
import type { StudyProgramProps } from '~/widgets/study-program'
import type { ProfiProgramProps } from '~/widgets/profi-program'
import type { DailyScheduleProps } from '~/widgets/daily-schedule'
import type { SubjectApplicationProps } from '~/widgets/subject-application'
import { typograf } from '~/shared/lib/typograf'

export const data = {
  hero: {
    schoolNameAccent: typograf('ОЛИМПИАДНЫЕ'),
    schoolName: typograf('ШКОЛЫ МФТИ'),
    title: typograf('Физика'),
    description: typograf('Программа для углубленной олимпиадной подготовки. Разбираем олимпиадные приемы и учимся решать задачи уровня муниципального и регионального этапа ВсОШ'),
    image: '/images/subject-hero/physics.png',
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
      { title: typograf('Топовая программа'), description: typograf('Мы разработали оптимальную программу подготовки к перечневым олимпиадам по физике'), image: '/images/subject-benefits/1.png', imagePlacement: 'corner' },
      { title: typograf('Сильнейшие преподаватели'), image: '/images/subject-benefits/2.png' },
      { title: typograf('Атмосфера Физтеха'), image: '/images/subject-benefits/3.png' },
    ],
    mentor: {
      name: ['Колдунов', 'Леонид Модестович'].map(typograf),
      role: typograf('методист'),
      image: '/images/subject-benefits/physics.png',
      background: '/images/subject-benefits/bg.png',
      achievements: [
        'Кандидат физико-математических наук',
        'Заместитель директора ЛФИ (МФТИ)',
        'Преподаватель кафедры общей физики МФТИ',
        'Входил в состав жюри заключительного этапа Всероссийской олимпиады по физике и олимпиады имени Максвелла',
        'Тренер юниорской сборной, которая представляет Россию на естественно-научной международной олимпиаде',
      ].map(typograf),
    },
  },
  teachers: {
    title: ['Преподаватели', 'направления'].map(typograf),
    items: [
      {
        name: ['Капитанов', 'Иван Васильевич'].map(typograf),
        image: '/images/teachers/teacher-1.png',
        background: '/images/subject-benefits/bg.png',
        achievements: ['Студент ЛФИ МФТИ', 'Преподаватель олимпиадной физики на образовательных сменах для школьников', 'Победитель перечневых олимпиад, член жюри Кубка ЛФИ'].map(typograf),
      },
      {
        name: ['Соколов', 'Игорь Вячеславович'].map(typograf),
        image: '/images/teachers/teacher-2.png',
        background: '/images/subject-benefits/bg.png',
        achievements: ['Студент ЛФИ МФТИ', 'Преподаватель олимпиадной физики', 'Победитель перечневых олимпиад', 'Член жюри Кубка ЛФИ'].map(typograf),
      },
      {
        name: ['Шлыков', 'Николай Юрьевич'].map(typograf),
        image: '/images/teachers/teacher-3.png',
        background: '/images/subject-benefits/bg.png',
        achievements: ['Студент ЛФИ МФТИ', 'Сотрудник Физического института им. П. Н. Лебедева РАН', 'Преподаватель практических занятий в ОЦ «Сириус»', 'Член жюри регионального этапа ВсОШ по физике и Кубка ЛФИ'].map(typograf),
      },
      {
        name: ['Мася', 'Максим Дмитриевич'].map(typograf),
        image: '/images/teachers/teacher-4.png',
        background: '/images/subject-benefits/bg.png',
        achievements: ['Выпускник МФТИ', 'Преподаватель олимпиадной физики на образовательных сменах МФТИ для школьников'].map(typograf),
      },
    ],
  },
  studyProgram: {
    title: typograf('Учебная программа'),
    description: typograf('Это проект программы, которая будет корректироваться под уровень группы.'),
    program: {
      slides: [{
        groups: [
          { title: typograf('8 класс'), topics: ['Кинематика', 'Статика', 'Гидростатика', 'Тепловые явления'].map(typograf) },
          { title: typograf('9 класс'), topics: ['Кинематика', 'Статика', 'Гидростатика', 'Электрические цепи'].map(typograf) },
          { title: typograf('10 класс'), topics: ['Термодинамика', 'Механика', 'Электричество'].map(typograf) },
          { title: typograf('11 класс'), topics: ['Колебания', 'Термодинамика', 'Механика', 'Электромагнетизм'].map(typograf) },
        ],
      }],
    },
  },
  profiProgram: {
    title: typograf('Программа ПРОФИ'),
    paragraphs: [
      'Если ты обладатель диплома призёра или победителя заключительного или регионального этапов ВсОШ — приглашаем в группы «ПРОФИ».',
      'Решение задач высочайшей сложности для подготовки к заключительным этапам. Преподают здесь наставники-методисты — сами победители олимпиад, которые знают все тонкости финальной подготовки.',
    ].map(typograf),
    notice: {
      text: typograf('Для подтверждения необходимо загрузить диплом'),
      image: '/images/profi-program/lamp.png',
      action: { text: typograf('В личный кабинет'), link: 'https://edu.mipt.ru/member/' },
    },
    program: { slides: [] },
    note: typograf('*Темы у базы и профи одинаковые, отличаются преподавателями, сложностью задач и глубиной погружения'),
    action: { text: typograf('Зарегистрироваться') },
  },
  dailySchedule: {
    title: typograf('Распорядок учебного дня'),
    description: typograf('В короткие учебные дни и дни написания олимпиад расписание меняется.'),
    image: '/images/daily-schedule/timeline.png',
    mobileImage: '/images/daily-schedule/timeline_mob.png',
    action: { text: typograf('Зарегистрироваться') },
  },
 application: {
    lastNamePlaceholder: typograf('Фамилия'),
    firstNamePlaceholder: typograf('Имя'),
    emailPlaceholder: typograf('Email'),
    sessionOptions: [{ value: 'winter-2027', label: typograf('Зимняя Олимпиадная школа МФТИ 2027'), description: typograf('4 января–12 января') }],
    subjectOptions: [{ value: 'physics', label: typograf('Физика') }],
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
} satisfies { hero: SubjectHeroProps, seasonBanner: SeasonBannerProps, benefits: SubjectBenefitsProps, teachers: SubjectTeachersProps, studyProgram: StudyProgramProps, profiProgram: ProfiProgramProps, dailySchedule: DailyScheduleProps, application: SubjectApplicationProps }
