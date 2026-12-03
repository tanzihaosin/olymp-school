export interface AppHeaderProps {
  partnerLogo?: string
  logos: {
    link: string
    image: string
    kind: 'image' | 'svg'
  }[]
  nav: {
    text: string
    link: string
  }[]
  cta: {
    text: string
    link: string
  }
}
