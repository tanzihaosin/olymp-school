import type { GrantsHeroProps } from '~/widgets/grants/hero'
import type { GrantsDirectionsProps } from '~/widgets/grants/directions'
import type { GrantsEligibilityProps } from '~/widgets/grants/eligibility'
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
} satisfies { hero: GrantsHeroProps, directions: GrantsDirectionsProps, eligibility: GrantsEligibilityProps }
