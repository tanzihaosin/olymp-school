export interface FaqProps {
  title: string
  categories: { value: string, label: string, items: { question: string, answer: string }[] }[]
}
