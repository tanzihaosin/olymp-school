import type { SubjectHeroProps } from '~/widgets/subject-hero'
import { typograf } from '~/shared/lib/typograf'

export const data = {
  hero: {
    schoolNameAccent: typograf('ОЛИМПИАДНЫЕ'),
    schoolName: typograf('ШКОЛЫ МФТИ'),
    title: typograf('Информатика'),
    description: typograf('Погружение в олимпиадное программирование. Упор на алгоритмы, структуры данных и тактику решения задач, соответствующих уровню от регионального до заключительного этапа ВсОШ и Открытой олимпиады школьников'),
    image: '/images/subject-hero/informatics.png',
  },
} satisfies { hero: SubjectHeroProps }
