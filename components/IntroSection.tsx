import { client } from '@/sanity/lib/client'
import { introQuery, type IntroResult } from '@/sanity/queries'

export default async function IntroSection() {
  const intro = await client.fetch<IntroResult>(introQuery)

  if (!intro) return null

  return (
    <section className="py-24 md:py-32">
      {intro.role && (
        <p className="text-sm font-medium tracking-widest text-zinc-400 uppercase mb-6">
          {intro.role}
        </p>
      )}
      {intro.name && (
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900 leading-tight mb-6">
          Hi, I&apos;m {intro.name}
        </h1>
      )}
      {intro.bio && (
        <p className="text-lg text-zinc-500 leading-relaxed max-w-xl mb-10">{intro.bio}</p>
      )}
      <div className="flex items-center gap-6 text-sm text-zinc-400">
        {intro.email && (
          <a href={`mailto:${intro.email}`} className="hover:text-zinc-900 transition-colors">
            Email
          </a>
        )}
        {intro.githubUrl && (
          <a
            href={intro.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 transition-colors"
          >
            GitHub
          </a>
        )}
        {intro.linkedinUrl && (
          <a
            href={intro.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 transition-colors"
          >
            LinkedIn
          </a>
        )}
        {intro.personalUrl && (
          <a
            href={intro.personalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 transition-colors"
          >
            Personal Website
          </a>
        )}
        {intro.whatsappNum && (
          <a
            href={`https://wa.me/${intro.whatsappNum}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 transition-colors"
          >
            WhatsApp
          </a>
        )}
      </div>
    </section>
  )
}
