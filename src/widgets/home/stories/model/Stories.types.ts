export interface Story {
  title: string
  image: string
  frames: { image: string; link?: string; linkText?: string }[]
}

export interface StoriesProps {
  items: Story[]
}
