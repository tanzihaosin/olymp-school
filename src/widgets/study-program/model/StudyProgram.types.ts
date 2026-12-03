import type { StudyProgramProps as StudyProgramUiProps } from '~/shared/ui/study-program'

export interface StudyProgramProps {
  title: string
  description: string
  program: StudyProgramUiProps
  prerequisites?: { title: string, groups: { title: string, items: string[] }[] }
  action?: { text: string, link?: string }
}
