import { typograf } from '~/shared/lib/typograf'
import type { FooterProps } from './Footer.types'

export const footerData = {
  logos: [
    { icon: 'mipt', link: 'https://mipt.ru/', external: true },
    { icon: 'olymp-school', link: '/' },
    { icon: 'crito', link: 'https://edu.mipt.ru/', external: true },
  ],
  navigation: [
    { text: typograf('Главная'), link: '/' },
    { text: typograf('Предметы'), link: '/#direction' },
    { text: typograf('FAQ'), link: '/#faq' },
  ],
  email: { text: typograf('it-education@phystech.edu'), link: 'mailto:it-education@phystech.edu' },
  phone: { text: typograf('+7 (967) 555-04-36'), link: 'tel:+79675550436', hours: typograf('Режим работы (пн–пт): 10:00–18:00') },
  address: ['141701, Россия, Московская область,', 'г. Долгопрудный, Научный пер., д. 4 корпус 1', '«Физтех.Цифра», ауд. 3.30'].map(typograf),
  legalLinks: [
    { text: typograf('Политика обработки персональных данных МФТИ'), link: '/files/Политика обработки персональных данных МФТИ.pdf' },
    { text: typograf('Сведения об образовательной организации'), link: 'https://new.mipt.ru/sveden/common' },
    { text: typograf('Лицензия на осуществление образовательной деятельности'), link: '/files/education-license.pdf' },
  ],
  socialLinks: [
    { icon: 'social-vk', link: 'https://vk.com/miptschool' },
    { icon: 'social-telegram', link: 'https://t.me/miptschool' },
    { icon: 'social-max', link: 'https://max.ru/miptschool' },
  ],
  copyright: typograf('Copyright © 2026 МФТИ'),
} satisfies FooterProps
