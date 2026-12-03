import type { GrantsHeroProps } from '~/widgets/grants/hero'
import type { GrantsDirectionsProps } from '~/widgets/grants/directions'
import type { GrantsEligibilityProps } from '~/widgets/grants/eligibility'
import type { GrantsMotivationLetterProps } from '~/widgets/grants/motivation-letter'
import type { GrantsSchoolApplicationProps } from '~/widgets/grants/school-application'
import type { GrantsTeacherApplicationProps } from '~/widgets/grants/teacher-application'
import { typograf } from '~/shared/lib/typograf'

export const data = {
  hero: {
    title: typograf('Гранты от Сбера'),
    subtitle: typograf('на летние смены Олимпиадных школ МФТИ'),
    deadline: typograf('Заявки принимаются до 3 мая 2026'),
    description: typograf('Сбер предоставляет призёрам и победителям (ПиПам) заключительного и регионального этапов ВсОШ 250 грантов на оплату обучения в рамках очных смен Олимпиадных школ МФТИ'),
    action: { text: typograf('Результаты'), link: '/pdf/grants-results-2026.pdf' },
    background: '/images/grants/hero/background.png',
    image: '/images/grants/hero/student.png',
  },
  directions: {
    title: typograf('Направления олимпиадных школ'),
    items: [
      { text: typograf('Математика'), link: '/math' },
      { text: typograf('Физика'), link: '/physics' },
      { text: typograf('Информатика'), link: '/informatics' },
      { text: typograf('Машинное обучение'), link: '/ml' },
      { text: typograf('Химия'), link: '/chemistry' },
    ],
    description: typograf('Информацию о каждом направлении и датах проведения смен можно найти на страницах направлений'),
    action: { text: typograf('Подробнее о сменах'), link: '/#direction' },
  },
  eligibility: {
    title: typograf('Кто может получить грант?'),
    audience: typograf('ПиПы регионального и заключительного этапа ВсОШ 2024/25 и 2025/26 гг. по профильному предмету'),
    grade: typograf('(школьники 9–10 классов)'),
    coverage: [
      { percentage: typograf('100%'), description: typograf('покрытие стоимости участия — для ПиПов заключительного этапа ВсОШ') },
      { percentage: typograf('60%'), description: typograf('покрытие стоимости участия — для ПиПов регионального этапа ВсОШ (финалисты, которые подали заявку от школы, получают полное покрытие стоимости)') },
    ],
  },
  motivationLetter: {
    title: typograf('Мотивационное письмо'),
    description: typograf('Рекомендуемый объём мотивационного письма — не более 2 страниц печатного текста формата А4. Придерживайся следующего плана.'),
    items: [
      { title: typograf('1. Опыт и достижения'), text: typograf('Чем из того, что ты уже сделал, ты гордишься? Расскажи о своем самом ярком результате — нам важно увидеть твой бэкграунд и то, как ты умеешь доводить дело до конца.') },
      { title: typograf('2. План на ближайшие годы'), text: typograf('В какой вуз и на какой факультет ты мечтаешь поступить? Как участие в смене поможет тебе сделать первый шаг к этой цели и подготовиться к университетской нагрузке? Расскажи про университет мечты. Нам важно понять, как участие в смене повлияет на достижение твоих целей.') },
      { title: typograf('3. Текущие знания и «пробелы»'), text: typograf('Какая тема в предмете тебе никак не дается, хотя ты честно пытаешься её понять? Расскажи, как именно занятия на смене помогут тебе наконец «пробить» эту стену. Не бойся признаться в пробелах. Нам важно увидеть, что ты понимаешь свои слабые места и готов над ними работать, а не просто хочешь «послушать что-нибудь интересное».') },
      { title: typograf('4. Твой вклад'), text: typograf('Чем ты можешь быть полезен или интересен другим ребятам? Расскажи о своем хобби или навыке, который сможет удивить или вдохновить всех. Может, ты круто играешь на гитаре, знаешь всё о нейросетях или умеешь объяснять сложные вещи простыми словами. Расскажи, почему с тобой будет круто в одной команде.') },
    ],
    image: '/images/grants/motivation-letter/student.png',
    achievements: {
      title: typograf('Другие достижения'),
      description: typograf('Наличие дипломов по профильным предметам олимпиад РСОШ (математика, физика, информатика, химия и смежные направления). При прочих равных участник с дипломами по олимпиадам имеет преимущество при отборе.'),
    },
    action: { text: typograf('Подать на грант'), link: '/' },
  },
  schoolApplication: {
    title: typograf('Увеличь свои шансы на грант!'),
    image: '/images/grants/school-application/megaphone.png',
    introduction: typograf('При дополнительной подаче от школы — твои шансы возрастают. Попроси учителя заполнить заявку от школы. Учитель должен предложить не менее 3-х учеников от школы подходящих по условиям'),
    description: typograf('При подаче от 3 до 5 школьников — гарантировано получение не менее одного гранта. От 6 до 10 школьников — не менее двух грантов. От 11 чел — не менее трех грантов.'),
    documentPrefix: typograf('Полные условия читай в'),
    document: { text: typograf('Положении о выдачи грантов'), link: '/files/grants-competition-rules-2026.pdf' },
  },
  teacherApplication: {
    title: typograf('Заявка от учителя'),
    subtitle: ['Готовите участников олимпиад?', 'Мы поможем вырастить победителей!'].map(typograf),
    image: '/images/grants/teacher-application/teacher.png',
    placeholders: {
      firstName: typograf('Имя учителя'),
      middleName: typograf('Отчество учителя'),
      lastName: typograf('Фамилия учителя'),
      school: typograf('Школа'),
      subject: typograf('Предмет, который Вы преподаёте'),
      email: typograf('Email'),
    },
    file: { label: typograf('Прикрепить документы'), removeText: typograf('Удалить документ'), accept: '.png,.jpg,.jpeg,.pdf,.doc,.docx,.xlsx' },
    consentPrefix: typograf('Я даю'),
    consentLink: typograf('согласие на обработку моих персональных данных'),
    privacyUrl: '/files/Политика обработки персональных данных МФТИ.pdf',
    submitText: typograf('Отправить'),
    requiredMessage: typograf('Это обязательное поле'),
    invalidNameMessage: typograf('Разрешена только кириллица'),
    invalidEmailMessage: typograf('Введите корректный адрес почты'),
    invalidFileTypeMessage: typograf('Неподдерживаемый формат файла'),
    invalidFileSizeMessage: typograf('Максимальный размер файла — 5 МБ'),
    consentMessage: typograf('Необходимо ваше согласие'),
    unavailableMessage: typograf('Отправка заявки пока недоступна.'),
  },
} satisfies { hero: GrantsHeroProps, directions: GrantsDirectionsProps, eligibility: GrantsEligibilityProps, motivationLetter: GrantsMotivationLetterProps, schoolApplication: GrantsSchoolApplicationProps, teacherApplication: GrantsTeacherApplicationProps }
