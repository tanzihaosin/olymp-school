export interface ParticipationStep {
  title: string
  description?: string
  image: string
  variant: 'first' | 'second' | 'third' | 'fourth' | 'fifth'
}

export interface ParticipationStepsProps {
  title: string
  steps: ParticipationStep[]
  action?: { text: string, link?: string }
}
