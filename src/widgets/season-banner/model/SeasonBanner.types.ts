export interface SeasonBannerProps {
  title: string
  year: string
  details: string[]
  action: { text: string, link?: string }
  photos: [string, string, string]
  decoration: string
}
