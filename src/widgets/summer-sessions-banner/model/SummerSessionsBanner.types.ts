export interface SummerSessionsBannerProps {
  title: string
  sessions: { date: string, grade?: string, status: string }[]
  image: string
  action: { text: string, link?: string }
}
