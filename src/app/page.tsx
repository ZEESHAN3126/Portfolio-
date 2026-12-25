import { ScrollStory } from '@/components/ScrollStory'
import { hero } from '@/data/portfolio'

export default function Home() {
  return (
    <main>
      <ScrollStory hero={hero} />
    </main>
  )
}
