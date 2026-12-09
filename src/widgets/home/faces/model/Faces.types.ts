export interface FacesProps {
  title: string
  expandText: string
  collapseText: string
  items: { name: string; image: string; tags: string[]; intro: string; more: string[] }[]
}
