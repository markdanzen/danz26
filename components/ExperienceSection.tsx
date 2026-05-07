import { client } from '@/sanity/lib/client'
import { experiencesQuery, type ExperiencesResult } from '@/sanity/queries'

export default async function ExperienceSection() {
  const experiences = await client.fetch<ExperiencesResult>(experiencesQuery)

  if (!experiences?.length) return null

  return (
    <section className="py-16 border-t border-zinc-100">
      <h2 className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-12">
        Experience
      </h2>
      <div className="flex flex-col gap-10">
        {experiences.map((exp) => (
          <div key={exp._id} className="grid md:grid-cols-[160px_1fr] gap-2 md:gap-8">
            <p className="text-sm text-zinc-400 pt-0.5">{exp.period}</p>
            <div>
              <p className="font-medium text-zinc-900">{exp.role}</p>
              <p className="text-sm text-zinc-400 mb-3">{exp.company}</p>
              <p className="text-sm text-zinc-500 leading-relaxed">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
