import { Contact } from '@/components/Contact'
import { ScrollStory } from '@/components/ScrollStory'
import { contact, hero } from '@/data/portfolio'

export default function Home() {
  return (
    <main>
      <ScrollStory hero={hero} />
      <Contact {...contact} />
    </main>
  )
}
