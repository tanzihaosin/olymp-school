import type { AppHeaderProps } from './AppHeader.types'

export const headerData: AppHeaderProps = {
  logos: [
    {
      link: '/',
      image: '/images/osh-logo.png',
      kind: 'image',
    },
    { link: 'https://mipt.ru/', image: 'mipt', kind: 'svg' },
  ],
  nav: [
    { text: 'Главная', link: '/' },
    { text: 'Предметы', link: '/#direction' },
    { text: 'FAQ', link: '/#faq' },
  ],
  cta: { text: 'Личный кабинет', link: 'https://edu.mipt.ru/member/' },
}

export const grantsHeaderData: AppHeaderProps = {
  logos: headerData.logos,
  partnerLogo: '/images/header/sber.png',
  nav: [
    { text: 'Гранты', link: '/grants' },
    { text: 'Олимпиадные школы', link: '/' },
  ],
  cta: headerData.cta,
}
