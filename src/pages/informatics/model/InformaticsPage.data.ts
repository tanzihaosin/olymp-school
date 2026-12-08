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
  teachers: {
    title: ['Преподаватели', 'направления'].map(typograf),
    items: [{
      name: ['Евколиди', 'Константин Дмитриевич'].map(typograf),
      image: '/images/teachers/teacher-10.png',
      achievements: [
        'Студент МФТИ',
        'Семинарист и ассистент курса «Алгоритмы и структуры данных» в МФТИ, учитель информатики и программирования в школе ЦПМ',
        'Составитель задач олимпиады «Технокубок»',
        'Победитель и призёр регионального этапа ВсОШ по информатике, призёр олимпиад ИОИП и «Технокубок»',
      ].map(typograf),
    }],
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
} satisfies { hero: SubjectHeroProps, seasonBanner: SeasonBannerProps, benefits: SubjectBenefitsProps, teachers: SubjectTeachersProps, studyProgram: StudyProgramProps, profiProgram: ProfiProgramProps, dailySchedule: DailyScheduleProps, application: SubjectApplicationProps }
