export interface ContactsProps {
  title: string
  phone: { text: string, link: string, hours: string }
  email: { text: string, link: string }
  address: string
  map: {
    center: [number, number]
    marker: [number, number]
    zoom: number
    markerTitle: string
    markerSubtitle: string
    link: string
    linkText: string
  }
  reviewsUrl: string
  socialLinks: { icon: string, link: string, label: string[] }[]
}
