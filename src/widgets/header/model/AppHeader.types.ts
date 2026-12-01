export interface AppHeaderProps {
  logos: {
    link: string
    image: string
    label: string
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
