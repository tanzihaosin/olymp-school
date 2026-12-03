export interface SubjectBenefit {
  title: string
  description?: string
  image: string
  imagePlacement?: 'corner' | 'center'
}

export interface SubjectBenefitsProps {
  title: string[]
  items: SubjectBenefit[]
  mentor?: SubjectMentor
}

export interface SubjectMentor {
  name: string[]
  role: string
  image: string
  background: string
  achievements?: string[]
  description?: string
}
