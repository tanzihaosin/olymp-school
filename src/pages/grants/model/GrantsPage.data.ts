import type { GrantsHeroProps } from '~/widgets/grants/hero'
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
} satisfies { hero: GrantsHeroProps }
