import type { StudyProgramProps as StudyProgramUiProps } from '~/shared/ui/study-program'

export interface StudyProgramProps {
  title: string
  description: string
  program: StudyProgramUiProps
  action?: { text: string, link?: string }
}
