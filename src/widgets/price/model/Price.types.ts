export interface PriceBenefit {
  icon: string
  title: string
  discount: string
  description: string
}

export interface PriceProps {
  title: string
  amount: string
  included: { text: string, highlighted?: boolean }[]
  description: string
  benefits?: PriceBenefit[]
  action?: { text: string, link?: string }
}
