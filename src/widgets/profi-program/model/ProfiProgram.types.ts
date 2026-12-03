import type { StudyProgramProps } from '~/shared/ui/study-program'

export interface ProfiProgramProps {
  title: string
  paragraphs: string[]
  notice: { text: string, image: string, action: { text: string, link: string } }
  program: StudyProgramProps
  note?: string
  action?: { text: string, link?: string }
}
