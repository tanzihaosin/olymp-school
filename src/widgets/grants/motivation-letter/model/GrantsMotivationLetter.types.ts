export interface GrantsMotivationLetterProps {
  title: string
  description: string
  items: { title: string, text: string }[]
  image: string
  achievements: { title: string, description: string }
  action: { text: string, link: string }
}
