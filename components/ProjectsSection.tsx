import { client } from '@/sanity/lib/client'
import { projectsQuery, type ProjectsResult } from '@/sanity/queries'

export default async function ProjectsSection() {
  const projects = await client.fetch<ProjectsResult>(projectsQuery)

  if (!projects?.length) return null

  return (
    <section className="py-16 border-t border-zinc-100">
      <h2 className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-12">
        Projects
      </h2>
      <div className="flex flex-col gap-8">
        {projects.map((project) => (
          <a
            key={project._id}
            href={project.url ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              <span className="font-medium text-zinc-900 group-hover:text-zinc-600 transition-colors">
                {project.name}
              </span>
              <span className="text-zinc-300 text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                ↗
              </span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed">{project.description}</p>
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-1">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </a>
        ))}
      </div>
    </section>
  )
}
