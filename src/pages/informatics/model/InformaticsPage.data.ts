import type { SubjectHeroProps } from '~/widgets/subject-hero'
import type { SeasonBannerProps } from '~/widgets/season-banner'
import type { SubjectBenefitsProps } from '~/widgets/subject-benefits'
import type { StudyProgramProps } from '~/widgets/study-program'
import type { SessionFormatProps } from '~/widgets/session-format'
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
    action: { text: typograf('Подать заявку'), link: 'https://edu.mipt.ru/member/' },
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
  sessionFormat: {
    title: typograf('Как проходят?'),
    duration: typograf('9'),
    durationLabel: typograf('дней'),
    format: typograf('ОЧНО'),
    description: typograf('На кампусе МФТИ — интенсивная подготовка и максимальное погружение в студенческую атмосферу Физтеха'),
    features: ['Ключевые олимпиадные темы', 'Дорешки', '2 тренировочные олимпиады', 'Комфортное общежитие', '5-разовое питание', 'Безопасность', 'Спортивные мероприятия', 'Развлекательные мероприятия'].map(typograf),
    images: Array.from({ length: 9 }, (_, index) => `/images/session-format/${index + 1}.png`),
  },
} satisfies { hero: SubjectHeroProps, seasonBanner: SeasonBannerProps, benefits: SubjectBenefitsProps, studyProgram: StudyProgramProps, sessionFormat: SessionFormatProps }
