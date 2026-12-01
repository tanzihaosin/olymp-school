export interface FooterProps {
  logos: { icon: string, link: string, external?: boolean }[]
  navigation: { text: string, link: string }[]
  email: { text: string, link: string }
  phone: { text: string, link: string, hours: string }
  address: string[]
  legalLinks: { text: string, link: string }[]
  socialLinks: { icon: string, link: string }[]
  copyright: string
}
