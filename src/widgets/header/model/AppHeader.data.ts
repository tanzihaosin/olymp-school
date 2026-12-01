import type { AppHeaderProps } from './AppHeader.types'

export const headerData: AppHeaderProps = {
  logos: [
    {
      link: '/',
      image: 'images/osh-logo.png',
      label: 'Олимпиадные школы МФТИ — на главную',
      kind: 'image',
    },
    { link: 'https://mipt.ru/', image: 'mipt', label: 'Сайт МФТИ', kind: 'svg' },
  ],
  nav: [
    { text: 'Главная', link: '/' },
    { text: 'Предметы', link: '/#direction' },
    { text: 'FAQ', link: '/#faq' },
  ],
  cta: { text: 'Личный кабинет', link: 'https://edu.mipt.ru/member/' },
}
