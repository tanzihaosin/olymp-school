export interface DirectionItem {
  title: string
  levels: string[]
  description: string
  link: string
  person: { name: string, role: string, image: string }
}

export interface DirectionsProps {
  title: string
  description: string
  olympiads: { main: string, group: string, groupItems: string[], other: string[] }
  profi: { paragraphs: string[], image: string }
  backgroundImage: string
  actionText: string
  items: DirectionItem[]
}
