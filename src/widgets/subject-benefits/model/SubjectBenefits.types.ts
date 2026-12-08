import type { PersonCardProps } from '~/shared/ui/person-card'

export interface SubjectBenefit {
  title: string
  description?: string
  image: string
  imagePlacement?: 'corner' | 'center'
}

export interface SubjectBenefitsProps {
  title: string[]
  items: SubjectBenefit[]
  mentor?: PersonCardProps
}

