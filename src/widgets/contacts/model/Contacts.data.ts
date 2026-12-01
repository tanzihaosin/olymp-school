import type { ContactsProps } from './Contacts.types'
import { typograf } from '~/shared/lib/typograf'

export const contactsData = {
    title: typograf('Контакты'),
    phone: { text: typograf('+7 (967) 555-04-36'), link: 'tel:+79675550436', hours: typograf('10:00–18:00 Мск (пн–пт)') },
    email: { text: typograf('it-education@phystech.edu'), link: 'mailto:it-education@phystech.edu' },
    address: typograf('141701, Россия, Московская область, г. Долгопрудный, Научный пер., д. 4 корпус 1 «Физтех.Цифра», ауд. 3.30'),
    mapUrl: 'https://yandex.ru/map-widget/v1/?ll=37.518898%2C55.928597&z=14&pt=37.518898%2C55.928597%2Cpm2rdm',
    reviewsUrl: 'https://yandex.ru/maps-reviews-widget/222677797433?comments',
    socialLinks: [
      { icon: 'social-telegram', link: 'https://t.me/miptschool', label: ['Наш канал', 'в телеграме'].map(typograf) },
      { icon: 'social-vk', link: 'https://vk.com/miptschool', label: ['Наше сообщество', 'ВКонтакте'].map(typograf) },
      { icon: 'social-max', link: 'https://max.ru/miptschool', label: ['Наш канал', 'в MAX'].map(typograf) },
    ],
  } satisfies ContactsProps
