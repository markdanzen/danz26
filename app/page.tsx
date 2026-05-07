import IntroSection from '@/components/IntroSection'
import ExperienceSection from '@/components/ExperienceSection'
import ProjectsSection from '@/components/ProjectsSection'
import SkillsSection from '@/components/SkillsSection'
import BlogSection from '@/components/BlogSection'

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 pb-32">
      <IntroSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <BlogSection />
    </main>
  )
}
