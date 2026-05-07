import { client } from '@/sanity/lib/client'
import { skillsQuery, type SkillsResult } from '@/sanity/queries'

export default async function SkillsSection() {
  const skills = await client.fetch<SkillsResult>(skillsQuery)

  if (!skills?.length) return null

  return (
    <section className="py-16 border-t border-zinc-100">
      <h2 className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-12">
        Skills
      </h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill._id}
            className="text-sm text-zinc-600 border border-zinc-200 px-3 py-1 rounded-full"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </section>
  )
}
