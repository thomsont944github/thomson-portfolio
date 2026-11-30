import { About } from '../components/About'
import { AISection } from '../components/AISection'
import { Architecture } from '../components/Architecture'
import { Contact } from '../components/Contact'
import { Education } from '../components/Education'
import { Experience } from '../components/Experience'
import { Hero } from '../components/Hero'
import { Projects } from '../components/Projects'
import { Skills } from '../components/Skills'
import { useDocumentMeta } from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentMeta()
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Architecture />
      <Experience />
      <Projects />
      <AISection />
      <Education />
      <Contact />
    </>
  )
}
