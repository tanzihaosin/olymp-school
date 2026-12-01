export interface ContactsProps {
  title: string
  phone: { text: string, link: string, hours: string }
  email: { text: string, link: string }
  address: string
  socialLinks: { icon: string, link: string, label: string[] }[]
}
