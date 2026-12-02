export interface StudyProgramGroup {
  title: string
  topics: string[]
}

export interface StudyProgramSlide {
  groups: StudyProgramGroup[]
}

export interface StudyProgramProps {
  slides: StudyProgramSlide[]
  columns?: 1 | 3
  slider?: boolean
}
